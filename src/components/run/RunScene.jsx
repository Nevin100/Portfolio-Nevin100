/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { WORLDS, rng } from "./worlds";

/*
 * The run: one canvas, one camera. Scroll progress (0 to 1) moves the camera
 * from station to station; it lingers at each one and travels between them.
 * A stream of light (the request) follows the path and fills as you go.
 */

const N = WORLDS.length; // 7 stations
const LAST = N - 1;
const XS = [0, 10, -2, 12, 0, 10, 2];
const station = (i) => ({ x: XS[i], z: -i * 40 });

const PALETTE = {
  dark: { bg: "#131209", line: "#F3E3C3", ember: "#FF6B2C", signal: "#FFFFFF", grid: "#3a332b", blend: THREE.AdditiveBlending },
  light: { bg: "#F5F3EE", line: "#3B2F23", ember: "#E8551A", signal: "#151410", grid: "#d6d3d1", blend: THREE.NormalBlending },
};

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.6)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeMaterials(p) {
  const glow = glowTexture();
  const lineOpts = { transparent: true, depthWrite: false, blending: p.blend };
  const pointOpts = { map: glow, transparent: true, depthWrite: false, sizeAttenuation: true, blending: p.blend };
  return {
    line: new THREE.LineBasicMaterial({ color: p.line, opacity: 0.75, ...lineOpts }),
    dim: new THREE.LineBasicMaterial({ color: p.line, opacity: 0.2, ...lineOpts }),
    ember: new THREE.LineBasicMaterial({ color: p.ember, opacity: 0.95, ...lineOpts }),
    emberSoft: new THREE.LineBasicMaterial({ color: p.ember, opacity: 0.25, ...lineOpts }),
    point: new THREE.PointsMaterial({ color: p.line, size: 0.35, opacity: 0.8, ...pointOpts }),
    emberPoint: new THREE.PointsMaterial({ color: p.ember, size: 0.5, opacity: 1, ...pointOpts }),
    signal: new THREE.LineBasicMaterial({ color: p.signal, opacity: 0.85, ...lineOpts }),
    signalPoint: new THREE.PointsMaterial({ color: p.signal, size: 0.5, opacity: 1, ...pointOpts }),
    headPoint: new THREE.PointsMaterial({ color: p.ember, size: 1.3, opacity: 1, ...pointOpts }),
    dust: new THREE.PointsMaterial({ color: p.line, size: 0.12, opacity: 0.45, ...pointOpts }),
  };
}

// Camera rests at a station while the user reads, then travels to the next.
function stair(s) {
  const i = Math.floor(s);
  if (i >= LAST) return LAST;
  const f = s - i;
  const k = Math.min(1, Math.max(0, (f - 0.2) / 0.6));
  const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  return i + e * 0.92 + f * 0.08;
}

function World({ progress, dark, compact }) {
  const { camera, scene, size } = useThree();
  const cur = useRef(progress.get() * LAST);
  const pointer = useRef({ x: 0, y: 0 });
  const portrait = size.width < size.height;

  const built = useMemo(() => {
    const p = dark ? PALETTE.dark : PALETTE.light;
    const M = makeMaterials(p);
    const root = new THREE.Group();

    // Stations.
    const worlds = WORLDS.map((make, i) => {
      const w = make(M, compact);
      const s = station(i);
      w.group.position.set(s.x + 11, 0, s.z - 4);
      root.add(w.group);
      return w;
    });

    // Floor grid that fades into fog.
    const grid = new THREE.GridHelper(420, 140, p.grid, p.grid);
    grid.position.set(4, 0, -120);
    grid.material.transparent = true;
    grid.material.opacity = dark ? 0.55 : 0.7;
    grid.material.depthWrite = false;
    root.add(grid);

    // The request path: starts in front of station 01, ends inside the output ring.
    const ctrl = [new THREE.Vector3(station(0).x + 3, 0.4, 7)];
    for (let i = 0; i < N; i++) {
      const s = station(i);
      ctrl.push(new THREE.Vector3(s.x + 6, 0.4, s.z + 1));
    }
    const end = station(LAST);
    ctrl.push(new THREE.Vector3(end.x + 11, 5, end.z - 4));
    const curve = new THREE.CatmullRomCurve3(ctrl, false, "centripetal");
    const SAMPLES = 900;
    const pathGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(SAMPLES));
    const pathDim = new THREE.Line(pathGeo, M.emberSoft);
    const pathLit = new THREE.Line(pathGeo.clone(), M.ember);
    root.add(pathDim, pathLit);

    const head = new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3()]), M.headPoint);
    root.add(head);

    // Data particles flowing along the part of the path already travelled.
    const FLOW = compact ? 40 : 90;
    const flowArr = new Float32Array(FLOW * 3);
    const flowGeo = new THREE.BufferGeometry();
    flowGeo.setAttribute("position", new THREE.BufferAttribute(flowArr, 3));
    root.add(new THREE.Points(flowGeo, M.emberPoint));

    // Ambient dust for depth.
    if (!compact) {
      const r = rng(3);
      const dust = [];
      for (let i = 0; i < 700; i++) dust.push(-30 + r() * 75, 0.5 + r() * 22, 30 - r() * 300);
      const dg = new THREE.BufferGeometry();
      dg.setAttribute("position", new THREE.Float32BufferAttribute(dust, 3));
      root.add(new THREE.Points(dg, M.dust));
    }

    return { root, worlds, curve, pathLit, head, flowArr, flowGeo, FLOW, SAMPLES, bg: p.bg, M };
  }, [dark, compact]);

  useEffect(() => {
    scene.add(built.root);
    scene.background = new THREE.Color(built.bg);
    scene.fog = new THREE.Fog(built.bg, 18, 72);
    return () => {
      scene.remove(built.root);
      built.root.traverse((o) => o.geometry && o.geometry.dispose());
      Object.values(built.M).forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    };
  }, [built, scene]);

  useEffect(() => {
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  // Where the camera sits and looks for station i.
  const rest = (i, outPos, outLook) => {
    const s = station(i);
    if (portrait) {
      outPos.set(s.x + 11, 3.4 + (i === LAST ? 1.6 : 0), s.z + 24);
      outLook.set(s.x + 11, 0.6 + (i === LAST ? 1.6 : 0), s.z - 4);
    } else {
      const lift = i === LAST ? 1.6 : 0;
      outPos.set(s.x + 1, 3.2 + lift, s.z + 14);
      outLook.set(s.x + 5, 5.2 + lift, s.z - 4);
    }
  };

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const target = progress.get() * LAST;
    cur.current += (target - cur.current) * Math.min(1, delta * 3.2);
    const u = stair(cur.current);

    const i = Math.min(LAST - 1, Math.floor(u));
    const f = u - i;
    rest(i, a, tmp);
    rest(i + 1, b, look);
    pos.copy(a).lerp(b, f);
    tmp.lerp(look, f);

    // A slight lean toward the cursor and a slow breathing drift.
    pos.x += pointer.current.x * 0.8 + Math.sin(t * 0.3) * 0.15;
    pos.y += -pointer.current.y * 0.4 + Math.cos(t * 0.25) * 0.1;
    camera.position.copy(pos);
    camera.lookAt(tmp);

    // Light up the path up to the current point.
    const pathT = Math.min(1, (u + 1) / (N + 1));
    built.pathLit.geometry.setDrawRange(0, Math.floor(pathT * built.SAMPLES));
    built.curve.getPoint(pathT, tmp);
    built.head.position.copy(tmp);

    for (let k = 0; k < built.FLOW; k++) {
      const pt = ((k / built.FLOW + t * 0.015) % 1) * pathT;
      built.curve.getPoint(pt, tmp);
      built.flowArr[k * 3] = tmp.x;
      built.flowArr[k * 3 + 1] = tmp.y + 0.05;
      built.flowArr[k * 3 + 2] = tmp.z;
    }
    built.flowGeo.attributes.position.needsUpdate = true;

    built.worlds.forEach((w) => w.update(t));
  });

  return null;
}

export default function RunScene({ progress, active, dark, compact }) {
  return (
    <Canvas
      dpr={compact ? 1 : [1, 1.75]}
      camera={{ fov: 50, near: 0.1, far: 220, position: [0, 3, 13] }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !compact, powerPreference: "high-performance" }}
    >
      <World progress={progress} dark={dark} compact={compact} />
    </Canvas>
  );
}
