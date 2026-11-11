import Reveal from "@/components/ui/Reveal";
import { capabilities } from "@/lib/content";

/* One dense sheet: six capability groups as columns, three entries down each. */
export default function Capabilities() {
  return (
    <section aria-labelledby="cap-h" className="mx-auto max-w-wrap px-4 pb-24 md:px-6 md:pb-36">
      <Reveal>
        <h2 id="cap-h" className="title text-[clamp(1.8rem,3.2vw,2.75rem)]">Capabilities</h2>
      </Reveal>
      <Reveal className="mt-8 grid grid-cols-2 border-t-2 border-ink md:grid-cols-3 xl:grid-cols-6">
        {capabilities.map((c) => (
          <div key={c.h} className="border-b border-rule pb-6 pr-4 pt-4 xl:border-b-0 xl:border-l xl:border-rule xl:pl-4 xl:first:border-l-0 xl:first:pl-0">
            <h3 className="text-[1.05rem] font-bold [font-stretch:112%]">{c.h}</h3>
            <ul className="mt-4">
              {c.items.map((it) => (
                <li key={it} className="border-t border-rule py-2.5 text-[0.95rem] leading-snug text-mute">{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
