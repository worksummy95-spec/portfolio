import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-var(--bar)*2)] max-w-wrap flex-col justify-center px-4 md:px-6">
      <p className="mono text-accent">#REF!</p>
      <h1 className="display mt-5 text-[clamp(2.4rem,7vw,5.5rem)]">This cell points at nothing.</h1>
      <p className="prose-measure mt-6 text-lg text-mute">The page you asked for is not in the register. It may have been moved or merged into another case.</p>
      <Link href="/" className="btn btn-solid mt-9 w-fit"><ArrowLeft size={16} weight="bold" aria-hidden /> Back to the summary</Link>
    </section>
  );
}
