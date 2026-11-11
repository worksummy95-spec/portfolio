import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { experience, hero } from "@/lib/content";

const WIDTHS = ["62%", "75%", "88%", "100%", "112%", "125%"];

export default function Record() {
  return (
    <section id="experience" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <Reveal>
        <h2 className="display max-w-[16ch] text-[clamp(2.1rem,5.2vw,4.4rem)]">{experience.note}</h2>
      </Reveal>

      {/* The path, set wider at every step. */}
      <Reveal>
        <ol aria-label="Career path" className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.15rem,2.1vw,1.9rem)] font-semibold leading-tight text-accent">
          {experience.path.map((p, i) => (
            <li key={p} className="flex items-baseline gap-3" style={{ fontStretch: WIDTHS[i], fontWeight: 420 + i * 60 }}>
              {p}
              {i < experience.path.length - 1 && <span aria-hidden className="text-faint [font-stretch:100%] [font-weight:400]">/</span>}
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <figure className="relative aspect-[4/5] max-w-[22rem] overflow-hidden border border-rule shadow-[var(--shadow)]">
            <Image src={hero.photo.src} alt="Sumanth Manjunath, seated on a rock in the snow" fill sizes="(max-width: 1024px) 80vw, 352px" className="object-cover object-[50%_40%]" />
          </figure>
          <div className="mt-8 flex max-w-[44ch] flex-col gap-4 text-mute">
            {experience.about.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          </div>
        </Reveal>

        <ol className="border-t-2 border-ink lg:col-span-8">
          {experience.arc.map((e, i) => (
            <Reveal key={e.org} as="li" i={i} className="grid gap-x-8 gap-y-3 border-b border-rule py-9 md:grid-cols-[8.5rem_minmax(0,1fr)]">
              <p className="display num text-[clamp(2.4rem,4vw,3.5rem)] text-accent">{e.yr}</p>
              <div>
                <h3 className="title text-[clamp(1.5rem,2.3vw,2rem)]">{e.org}</h3>
                <p className="mt-2 font-semibold">{e.role}</p>
                <p className="mono mt-1.5 text-faint">{e.dates}</p>
                <p className="prose-measure mt-4 text-mute">{e.p}</p>
                <p className="mt-4 text-[0.95rem] font-medium">{e.scope.join(", ")}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
