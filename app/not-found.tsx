import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  // Keep 404s out of the index, and don't let them inherit the homepage canonical.
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center justify-center bg-ink px-4">
      <div className="text-center">
        <p className="font-display text-7xl font-extrabold text-brand sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-white/60">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          <ArrowLeft className="size-4" />
          Back to Homepage
        </Link>
      </div>
    </section>
  );
}
