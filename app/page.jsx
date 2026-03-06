import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AI Tools Hub",
    description: "Free AI generators for names, bios, titles, startups, and slogans.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.vercel.app"
  };

  return (
    <div className="container-app py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="rounded-2xl bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500 px-6 py-10 text-white sm:px-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">AI Tools for Faster Content and Branding</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
          Use practical generators for names, bios, titles, and slogans. Pick a tool below, enter your idea,
          and get instant suggestions.
        </p>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </section>
    </div>
  );
}