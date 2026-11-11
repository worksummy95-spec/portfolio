import Reveal from "@/components/ui/Reveal";
import { pov } from "@/lib/content";

/* The one field of solid ink on the page: the point of view. */
export default function Pov() {
  return (
    <section aria-labelledby="pov-h" className="bg-field text-onfield selection:bg-onfield selection:text-field">
      <div className="mx-auto max-w-wrap px-4 py-24 md:px-6 md:py-40">
        <Reveal>
          <h2 id="pov-h" className="display max-w-[22ch] text-[clamp(2.1rem,5.4vw,4.75rem)]">
            {pov.statement[0]}
            <span className="mt-[0.35em] block opacity-70 [font-stretch:88%] [font-weight:480]">{pov.statement[1]}</span>
          </h2>
        </Reveal>
        <ol className="mt-16 border-t-2 border-onfield md:mt-24">
          {pov.principles.map((p, i) => (
            <Reveal key={p.h} as="li" i={i} className="grid gap-x-8 gap-y-2 border-b border-onfield/30 py-7 md:grid-cols-12">
              <h3 className="title text-[clamp(1.4rem,2.3vw,1.95rem)] md:col-span-5">{p.h}</h3>
              <p className="max-w-[58ch] text-onfield/85 md:col-span-7">{p.p}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
