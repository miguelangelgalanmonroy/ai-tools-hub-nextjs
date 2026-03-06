import Link from "next/link";

export default function ToolCard({ tool }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <h2 className="text-xl font-semibold text-slate-900">{tool.name}</h2>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
      <Link
        href={`/tools/${tool.slug}`}
        className="mt-6 inline-flex w-fit items-center rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900"
      >
        Open Tool
      </Link>
    </article>
  );
}