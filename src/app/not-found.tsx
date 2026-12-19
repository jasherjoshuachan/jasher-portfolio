import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="font-heading text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="mt-6 text-accent hover:text-accent-hover underline">
        Back to home
      </Link>
    </div>
  );
}
