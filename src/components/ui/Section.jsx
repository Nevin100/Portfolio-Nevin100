/* eslint-disable react/prop-types */
import { Reveal } from "../../lib/motion";
import SplitTitle from "./SplitTitle";
import Wireframe from "./Wireframe";

/**
 * Shared section shell: consistent width and spacing, and a header with a
 * split headline (heavy word, thin ember word, section index), an intro, an
 * optional action on the right and a small turning wireframe object.
 *
 * Pass `strong` + `light` for the split headline. `title` still works for a
 * plain headline.
 */
export default function Section({
  id,
  eyebrow,
  title,
  strong,
  light,
  index,
  stack = false,
  intro,
  action,
  shape,
  children,
  className = "",
  headerClassName = "",
  inner = true,
}) {
  const hasHeader = eyebrow || title || strong;
  const header = hasHeader && (
    <div className={`relative mb-12 grid gap-8 lg:mb-16 lg:grid-cols-[1fr_auto] lg:items-end ${headerClassName}`}>
      <div className="min-w-0">
        {eyebrow && (
          <Reveal>
            <p className="eyebrow mb-6">{eyebrow}</p>
          </Reveal>
        )}
        {strong ? (
          <SplitTitle strong={strong} light={light} index={index} stack={stack} />
        ) : (
          title && (
            <Reveal>
              <h2 className="display-2 max-w-hero pb-1 text-base-content">{title}</h2>
            </Reveal>
          )
        )}
        {intro && (
          <Reveal delay={0.12}>
            <p className="body-3 mt-6 max-w-xl text-base-content/60 lg:text-lg">{intro}</p>
          </Reveal>
        )}
      </div>
      {(action || shape) && (
        <Reveal delay={0.16} className="flex items-end gap-6 lg:flex-col lg:items-end">
          {shape && <Wireframe shape={shape} className="hidden h-28 w-28 sm:block lg:h-36 lg:w-36" />}
          {action}
        </Reveal>
      )}
    </div>
  );

  return (
    <section id={id} className={`scroll-mt-24 py-24 lg:py-32 ${inner ? "px-4 sm:px-6" : ""} ${className}`}>
      {inner ? (
        <div className="mx-auto max-w-6xl">
          {header}
          {children}
        </div>
      ) : (
        <>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">{header}</div>
          {children}
        </>
      )}
    </section>
  );
}
