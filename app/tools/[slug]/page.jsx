import Link from "next/link";
import { notFound } from "next/navigation";
import ToolForm from "@/components/ToolForm";
import { getSiteUrl } from "@/lib/siteConfig";
import { getToolBySlug, tools } from "@/lib/tools";

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return {
      title: "Tool Not Found"
    };
  }

  return {
    title: tool.name,
    description: tool.description,
    keywords: [tool.name, "AI generator", "free AI tool"],
    alternates: {
      canonical: `/tools/${tool.slug}`
    },
    openGraph: {
      title: `${tool.name} | AI Tools Hub`,
      description: tool.description,
      url: `/tools/${tool.slug}`
    }
  };
}

export default function ToolPage({ params }) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${getSiteUrl()}/tools/${tool.slug}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  };

  return (
    <div className="container-app py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Link href="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
        Back to all tools
      </Link>

      <header className="mt-5 rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8">
        <p className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          Tool Workspace
        </p>
        <h1 className="mt-3 font-[var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{tool.description}</p>
      </header>

      <div className="mt-8 max-w-4xl">
        <ToolForm tool={tool} />
      </div>
    </div>
  );
}