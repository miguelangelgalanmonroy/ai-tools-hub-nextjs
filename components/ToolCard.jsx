import Link from "next/link";

export default function ToolCard({ tool, index = 0 }) {
  const delayClass = ["fade-up", "fade-up-delay-1", "fade-up-delay-2"][index % 3];

  return (
    <article
      className={`${delayClass} card-lift flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm`}
    >
      <div className="inline-flex w-fit rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
        AI Generator
      </div>

      <h2 className="mt-4 font-[var(--font-heading)] text-xl font-semibold text-slate-900">{tool.name}</h2>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>

      <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">{tool.outputHint}</p>

      <Link
        href={`/tools/${tool.slug}`}
        className="mt-6 inline-flex w-fit items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Open Tool
      </Link>
    </article>
  );
}