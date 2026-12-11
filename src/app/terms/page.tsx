import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Octazen Technologies LLP",
  description: "Terms for using the Octazen Technologies LLP website.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-base xl:px-0">
      <Link href="/" className="text-primary">
        Back home
      </Link>
      <h1 className="text-header font-medium text-black">Terms of Service</h1>
      <p>
        This website presents the services, work, and contact details of Octazen
        Technologies LLP. Project work begins only after a separate written
        agreement. Case studies describe completed work and do not guarantee a
        specific outcome for a new engagement.
      </p>
      <p>
        Site content is owned by Octazen Technologies LLP. Please ask before
        reusing it.
      </p>
      <p>© 2026 Octazen Technologies LLP.</p>
    </main>
  );
}