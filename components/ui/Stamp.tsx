import { Wrench, Checks, ChartLineUp, UsersThree, Ruler, BoundingBox, Signpost, HourglassMedium } from "@phosphor-icons/react/dist/ssr";

/*
 * Status stamps. One ink colour; the form carries the meaning, so the system
 * never depends on hue. Solid = it exists or was measured. Outline = delivered
 * through others. Dashed or dotted = designed or planned, not done.
 */
const forms = {
  Built: { Icon: Wrench, cls: "bg-accent text-onaccent border-accent" },
  Validated: { Icon: Checks, cls: "bg-accent text-onaccent border-accent" },
  Measured: { Icon: ChartLineUp, cls: "bg-accent text-onaccent border-accent" },
  Coordinated: { Icon: UsersThree, cls: "border-accent text-accent" },
  Specified: { Icon: Ruler, cls: "border-accent text-accent" },
  Framework: { Icon: BoundingBox, cls: "border-dashed border-accent text-accent" },
  Roadmap: { Icon: Signpost, cls: "border-dotted border-accent text-accent" },
} as const;

export type StatusName = keyof typeof forms;
const pending = { Icon: HourglassMedium, cls: "border-dashed border-accent text-accent" };

export function Stamp({ label, tone }: { label: string; tone?: "field" }) {
  const f = (forms as Record<string, { Icon: typeof Wrench; cls: string }>)[label] ?? pending;
  const cls = tone === "field"
    ? f.cls.replace(/bg-accent/g, "bg-onfield").replace(/text-onaccent/g, "text-field").replace(/border-accent/g, "border-onfield").replace(/text-accent/g, "text-onfield")
    : f.cls;
  return (
    <span className={"inline-flex h-7 items-center gap-1.5 whitespace-nowrap max-[359px]:h-auto max-[359px]:min-h-7 max-[359px]:whitespace-normal border-[1.5px] px-2 text-[0.72rem] font-semibold uppercase tracking-[0.05em] [font-stretch:82%] " + cls}>
      <f.Icon size={14} weight="bold" aria-hidden />
      {label}
    </span>
  );
}

/* "Built · Validated" becomes two stamps side by side. */
export default function Stamps({ status, tone, className = "" }: { status: string; tone?: "field"; className?: string }) {
  return (
    <span className={"inline-flex flex-wrap gap-1.5 " + className}>
      {(status.split(" · ").every((s) => s in forms) ? status.split(" · ") : [status.replace(" · ", ", ")]).map((s) => <Stamp key={s} label={s} tone={tone} />)}
    </span>
  );
}
