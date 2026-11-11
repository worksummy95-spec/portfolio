import { Stamp } from "@/components/ui/Stamp";
import Reveal from "@/components/ui/Reveal";
import { statusGlossary } from "@/lib/content";

/* The key to the whole site: what each status stamp does and does not claim. */
export default function Legend() {
  return (
    <section aria-labelledby="legend-h" className="border-y border-rule bg-band">
      <div className="mx-auto grid max-w-wrap gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 id="legend-h" className="title text-[clamp(1.8rem,3.2vw,2.75rem)]">Every claim on this site carries a status.</h2>
          <p className="mt-5 max-w-[38ch] text-mute">
            A framework is not an implementation, and a plan is not a result. The stamps say which is which.
          </p>
        </Reveal>
        <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
          {statusGlossary.map((g, i) => (
            <Reveal key={g.status} i={i % 2} className="flex items-center gap-4 border-t border-rule py-4">
              <dt className="w-[8.75rem] shrink-0"><Stamp label={g.status} /></dt>
              <dd className="text-[0.98rem] leading-snug">{g.means}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
