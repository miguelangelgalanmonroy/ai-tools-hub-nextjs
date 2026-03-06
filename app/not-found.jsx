import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-app py-20 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-900"
      >
        Back Home
      </Link>
    </div>
  );
}