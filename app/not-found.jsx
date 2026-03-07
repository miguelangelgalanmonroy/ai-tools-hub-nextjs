import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-app py-20 text-center">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white/85 p-10 shadow-sm backdrop-blur-sm">
        <h1 className="font-[var(--font-heading)] text-3xl font-semibold text-slate-900">Page Not Found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}