import ToolCard from "@/components/ToolCard";
import { getSiteUrl } from "@/lib/siteConfig";
import { tools } from "@/lib/tools";

const highlights = [
  "Live model + automatic demo fallback",
  "Fast generation flow with copy + history",
  "SEO-ready routes for organic growth"
];

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AI Tools Hub",
    description: "Free AI generators for names, bios, titles, startups, and slogans.",
    url: siteUrl
  };

  return (
    <div className="container-app py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-900 px-6 py-12 text-white sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-20" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative">
          <p className="fade-up inline-flex rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-blue-100">
            Conversion-focused AI micro-tools
          </p>
          <h1 className="fade-up-delay-1 mt-5 max-w-3xl font-[var(--font-heading)] text-3xl font-semibold tracking-tight sm:text-5xl">
            Build brand assets faster with reliable AI workflows.
          </h1>
          <p className="fade-up-delay-2 mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            Generate names, bios, titles and slogans in seconds. Built for founders, creators, and marketing teams
            who need speed without sacrificing quality.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item} className="surface-glass rounded-xl px-4 py-3 text-xs text-slate-700 sm:text-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <ToolCard key={tool.slug} tool={tool} index={index} />
        ))}
      </section>
    </div>
  );
}