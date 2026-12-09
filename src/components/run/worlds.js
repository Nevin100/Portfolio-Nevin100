import * as THREE from "three";

/*
 * Procedural wireframe worlds for the seven stations of the run.
 * Everything is drawn as line segments so it reads as a glowing blueprint.
 * Each builder returns { group, update(t) }, with its base at the origin.
 */

// Small seeded random generator so the worlds look the same on every visit.
export function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Collects line segments, then builds one LineSegments object. */
class Lines {
  constructor() {
    this.p = [];
  }
  seg(a, b) {
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    return this;
  }
  poly(pts, closed = false) {
    for (let i = 0; i < pts.length - 1; i++) this.seg(pts[i], pts[i + 1]);
    if (closed) this.seg(pts[pts.length - 1], pts[0]);
    return this;
  }
  // Box with its base at y0.
  box(x, y0, z, w, h, d) {
    const x0 = x - w / 2, x1 = x + w / 2, y1 = y0 + h, z0 = z - d / 2, z1 = z + d / 2;
    const c = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) =>
      this.seg(c[a], c[b])
    );
    return this;
  }
  // Circle in the xz plane ("floor") or xy plane ("wall").
  circle(cx, cy, cz, r, n = 64, plane = "xz", gap = false) {
    for (let i = 0; i < n; i++) {
      if (gap && i % 2) continue;
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      const p = (a) =>
        plane === "xz"
          ? [cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]
          : [cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz];
      this.seg(p(a0), p(a1));
    }
    return this;
  }
  build(material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    return new THREE.LineSegments(g, material);
  }
}

function points(positions, material) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions.flat(), 3));
  return new THREE.Points(g, material);
}

function edges(geometry, material) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 1), material);
}

/* 01 · Input: a prompt monolith with lines of "text" and a blinking cursor. */
export function monolith(M) {
  const group = new THREE.Group();
  const L = new Lines().box(0, 0, 0, 7, 0.5, 3.6).box(0, 0.5, 0, 3.4, 8.5, 0.9);
  const D = new Lines();
  for (let k = 1; k < 4; k++) D.seg([-1.7 + k * 0.85, 0.5, 0.46], [-1.7 + k * 0.85, 9, 0.46]);
  for (let y = 1.35; y < 9; y += 0.85) D.seg([-1.7, y, 0.46], [1.7, y, 0.46]);
  D.circle(0, 4.8, -1.2, 6.2, 96, "xy");
  D.circle(0, 0, 0, 7.5, 96, "xz");

  const E = new Lines();
  [[7.7, 2.5], [7.15, 1.7], [6.6, 2.2], [6.05, 1.2]].forEach(([y, len]) => E.seg([-1.3, y, 0.5], [-1.3 + len, y, 0.5]));

  const cursor = new Lines().box(0.15, 5.3, 0.5, 0.25, 0.45, 0.02).build(M.ember);
  group.add(L.build(M.line), D.build(M.dim), E.build(M.ember), cursor);

  return {
    group,
    update(t) {
      cursor.visible = Math.floor(t * 1.8) % 2 === 0;
    },
  };
}

/* 02 · Parse: a syntax tree branching up into the sky. */
export function tree(M, compact) {
  const group = new THREE.Group();
  const r = rng(7);
  const L = new Lines();
  const nodes = [];
  const leaves = [];
  const X = new THREE.Vector3(1, 0, 0);
  const Z = new THREE.Vector3(0, 0, 1);
  const Y = new THREE.Vector3(0, 1, 0);

  const grow = (p, dir, len, depth) => {
    const e = p.clone().addScaledVector(dir, len);
    L.seg(p.toArray(), e.toArray());
    if (depth === 0) {
      leaves.push(e.toArray());
      return;
    }
    nodes.push(e.toArray());
    const kids = depth > 3 ? 3 : 2;
    for (let k = 0; k < kids; k++) {
      const nd = dir
        .clone()
        .applyAxisAngle(X, (r() - 0.5) * 1.1)
        .applyAxisAngle(Z, (r() - 0.5) * 1.1)
        .applyAxisAngle(Y, (k / kids) * Math.PI * 2 + r());
      nd.y = Math.max(nd.y, 0.3);
      nd.normalize();
      grow(e, nd, len * 0.74, depth - 1);
    }
  };
  grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 3.4, compact ? 4 : 5);

  const D = new Lines().circle(0, 0, 0, 3, 64, "xz").circle(0, 0, 0, 6, 96, "xz");
  group.add(L.build(M.line), D.build(M.dim), points(nodes, M.point), points(leaves, M.emberPoint));
  return {
    group,
    update(t) {
      group.rotation.y = t * 0.05;
    },
  };
}

/* 03 · Agents: an orchestrator with six agents orbiting it. */
export function agents(M) {
  const group = new THREE.Group();
  const center = new THREE.Group();
  center.position.y = 4.6;
  group.add(center);

  const core = edges(new THREE.IcosahedronGeometry(1.7, 1), M.ember);
  center.add(core);
  center.add(new Lines().seg([0, -4.6, 0], [0, -1.7, 0]).circle(0, -4.6, 0, 2.2, 48, "xz").build(M.dim));

  const orbit = new THREE.Group();
  orbit.rotation.x = 0.32;
  center.add(orbit);

  const R = 5.2;
  const agentPos = [];
  const spokes = new Lines().circle(0, 0, 0, R, 96, "xz");
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = [Math.cos(a) * R, 0, Math.sin(a) * R];
    agentPos.push(p);
    spokes.seg([0, 0, 0], p);
    const agent = edges(new THREE.IcosahedronGeometry(0.62, 0), M.line);
    agent.position.set(...p);
    orbit.add(agent);
  }
  orbit.add(spokes.build(M.dim));

  const pulseGeo = new THREE.BufferGeometry();
  const pulseArr = new Float32Array(6 * 3);
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulseArr, 3));
  orbit.add(new THREE.Points(pulseGeo, M.signalPoint));

  return {
    group,
    update(t) {
      orbit.rotation.y = t * 0.22;
      core.rotation.y = -t * 0.18;
      core.rotation.x = t * 0.07;
      for (let i = 0; i < 6; i++) {
        const f = (t * 0.45 + i * 0.17) % 1;
        pulseArr[i * 3] = agentPos[i][0] * f;
        pulseArr[i * 3 + 1] = 0;
        pulseArr[i * 3 + 2] = agentPos[i][2] * f;
      }
      pulseGeo.attributes.position.needsUpdate = true;
    },
  };
}

/* 04 · Tools: a field of blocks, one per project, featured ones lit. */
export function tools(M) {
  const group = new THREE.Group();
  const r = rng(21);
  const L = new Lines();
  const E = new Lines();
  const D = new Lines();
  const featured = new Set([6, 8, 12]);
  const cols = 5, rows = 4, gap = 2.6;
  let i = 0;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - (cols - 1) / 2) * gap;
      const z = (row - (rows - 1) / 2) * gap;
      const h = featured.has(i) ? 5 + r() * 2 : 1 + r() * 3.5;
      (featured.has(i) ? E : L).box(x, 0, z, 1.6, h, 1.6);
      D.box(x, 0, z, 2.2, 0.02, 2.2);
      i++;
    }
  }
  group.add(L.build(M.line), E.build(M.ember), D.build(M.dim));
  return { group, update() {} };
}

/* 05 · Review: checkpoint gates climbing like a ladder. */
export function review(M) {
  const group = new THREE.Group();
  const L = new Lines();
  const E = new Lines();
  const D = new Lines();
  const tops = { line: [], ember: [] };
  const n = 5;
  for (let k = 0; k < n; k++) {
    const x = k * 2.5 - 5;
    const z = -k * 1.4;
    const base = k * 1.1;
    const h = 3.6 + k * 0.5;
    const last = k === n - 1;
    const G = last ? E : L;
    if (base > 0) D.box(x, 0, z, 2.8, base, 2);
    // A portal with depth: two frames joined at the corners.
    [-0.45, 0.45].forEach((dz) => {
      G.seg([x - 1.2, base, z + dz], [x - 1.2, base + h, z + dz]);
      G.seg([x + 1.2, base, z + dz], [x + 1.2, base + h, z + dz]);
      G.seg([x - 1.2, base + h, z + dz], [x + 1.2, base + h, z + dz]);
    });
    G.seg([x - 1.2, base + h, z - 0.45], [x - 1.2, base + h, z + 0.45]);
    G.seg([x + 1.2, base + h, z - 0.45], [x + 1.2, base + h, z + 0.45]);
    (last ? E : D).seg([x - 1.2, base + h * 0.55, z + 0.45], [x + 1.2, base + h * 0.55, z + 0.45]);
    (last ? tops.ember : tops.line).push([x, base + h + 0.6, z]);
  }
  group.add(
    L.build(M.line),
    E.build(M.ember),
    D.build(M.dim),
    points(tops.line, M.signalPoint),
    points(tops.ember, M.headPoint)
  );
  return { group, update() {} };
}

/* 06 · Deploy: server racks under a cloud dome. */
export function deploy(M, compact) {
  const group = new THREE.Group();
  const L = new Lines();
  const D = new Lines();
  const leds = [];
  [0, -3].forEach((z) => {
    [-4.5, -1.5, 1.5, 4.5].forEach((x) => {
      L.box(x, 0, z, 1.6, 5.2, 1.3);
      for (let y = 0.5; y < 5; y += 0.55) {
        D.seg([x - 0.65, y, z + 0.66], [x + 0.65, y, z + 0.66]);
        leds.push([x + 0.5, y + 0.2, z + 0.67]);
      }
    });
  });

  // Dome drawn with meridians and parallels.
  const R = 8.6, cz = -1.5;
  const merid = compact ? 12 : 18;
  for (let j = 0; j < merid; j++) {
    const phi = (j / merid) * Math.PI * 2;
    const pts = [];
    for (let s = 0; s <= 12; s++) {
      const th = (s / 12) * (Math.PI / 2);
      pts.push([Math.cos(phi) * Math.cos(th) * R, Math.sin(th) * R, cz + Math.sin(phi) * Math.cos(th) * R]);
    }
    D.poly(pts);
  }
  for (let s = 1; s < 6; s++) {
    const th = (s / 6) * (Math.PI / 2);
    D.circle(0, Math.sin(th) * R, cz, Math.cos(th) * R, 72, "xz");
  }
  D.circle(0, 0, cz, R, 96, "xz");

  const ledMat = M.signalPoint.clone();
  group.add(L.build(M.line), D.build(M.dim), points(leds, ledMat));
  return {
    group,
    update(t) {
      ledMat.opacity = 0.55 + 0.45 * Math.sin(t * 3);
    },
  };
}

/* 07 · Output: rings turning around the arrival point. */
export function output(M) {
  const group = new THREE.Group();
  const cy = 5;
  const ring1 = new Lines().circle(0, 0, 0, 5.2, 72, "xy", true).build(M.ember);
  const ring2 = new Lines().circle(0, 0, 0, 4, 56, "xy", true).build(M.line);
  const ring3 = new Lines().circle(0, 0, 0, 2.8, 40, "xy", true).build(M.dim);
  [ring1, ring2, ring3].forEach((r) => {
    r.position.y = cy;
    group.add(r);
  });

  const T = new Lines();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r0 = i % 5 === 0 ? 5.6 : 5.75;
    T.seg([Math.cos(a) * r0, cy + Math.sin(a) * r0, 0], [Math.cos(a) * 6.1, cy + Math.sin(a) * 6.1, 0]);
  }
  T.circle(0, 0, 0, 6.4, 96, "xz").seg([0, 0, 0], [0, cy - 2.8, 0]);
  group.add(T.build(M.dim), points([[0, cy, 0]], M.headPoint));

  return {
    group,
    update(t) {
      ring1.rotation.z = t * 0.15;
      ring2.rotation.z = -t * 0.22;
      ring3.rotation.z = t * 0.35;
    },
  };
}

export const WORLDS = [monolith, tree, agents, tools, review, deploy, output];
