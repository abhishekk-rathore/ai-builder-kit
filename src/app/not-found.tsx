import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">That URL is not part of the toolkit.</p>
      <Link href="/" className="mt-6 inline-flex text-sm font-medium text-accent hover:underline">
        Back home
      </Link>
    </div>
  );
}
