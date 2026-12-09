import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { STATIONS } from "../../data/run";
import { RESUME_URL, scrollToSection } from "../../lib/site";
import { Reveal } from "../../lib/motion";

// The run without the camera flight: used under reduced motion or without
// WebGL. The seven chapters read as a vertical trace.
export default function RunStatic() {
  return (
    <section id="top" aria-label="The run: my work as one pipeline" className="px-4 pb-16 pt-32 sm:px-6 lg:pt-40">
      <h1 className="sr-only">Nevin Bali, AI engineer and full stack developer</h1>
      <ol className="relative mx-auto flex max-w-6xl flex-col gap-24 border-l pl-6 hairline sm:pl-10">
        {STATIONS.map((s, i) => (
          <li key={s.id} className="relative">
            <span
              className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 sm:-left-[47px] ${
                i === 0 || i === STATIONS.length - 1 ? "border-primary bg-primary" : "border-primary bg-base-100"
              }`}
              aria-hidden
            />
            <Reveal>
              <p className="eyebrow mb-4">
                {String(i + 1).padStart(2, "0")} · {s.node} <span className="text-base-content/40">· {s.label}</span>
              </p>
              <h2 className={`${i === 0 ? "display-1 hero-gradient" : "display-2 text-base-content"} pb-2`}>
                {s.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="body-3 mt-6 max-w-xl text-base-content/70">{s.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {s.primary && (
                  <button type="button" onClick={() => scrollToSection(s.primary.target)} className="btn-primary-ember">
                    {s.primary.label}
                    <ArrowRight size={18} weight="bold" />
                  </button>
                )}
                {s.resume && (
                  <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-hud">
                    Read my resume
                    <ArrowUpRight size={14} weight="bold" />
                  </a>
                )}
                {s.stepOff && (
                  <button type="button" onClick={() => scrollToSection(s.stepOff.target)} className="btn-hud">
                    Step off · {s.stepOff.label}
                    <ArrowRight size={14} weight="bold" />
                  </button>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
