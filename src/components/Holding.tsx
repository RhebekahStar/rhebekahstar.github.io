import { site } from "@/data/site";

/**
 * The holding page: what every address shows while `ready` is false in
 * src/data/site.ts. It says a place is being kept, and asks for nothing.
 */
export default function Holding() {
  return (
    <div className="frame below-ribbon flex flex-1 flex-col pb-20">
      <h1 className="max-w-[13ch] text-[clamp(2.6rem,8.2vw,5.25rem)] leading-[1.02] tracking-[-0.02em]">
        {site.holding.title}
      </h1>
      <div className="prose-serif mt-10 text-ink-soft sm:mt-12">
        {site.holding.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
