import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Octazen Technologies LLP",
  description: "How Octazen Technologies LLP handles information shared through this website.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-base xl:px-0">
      <Link href="/" className="text-primary">
        Back home
      </Link>
      <h1 className="text-header font-medium text-black">Privacy Policy</h1>
      <p>
        Octazen Technologies LLP uses the details you submit through the contact
        form — name, email, phone, company, and message — only to reply to your
        enquiry. We do not sell that information.
      </p>
      <p>
        The form sends that message by email to
        contact@octazentechnologies.com. If you want a copy of what we hold, or
        want it removed, email that same address.
      </p>
      <p>© 2026 Octazen Technologies LLP.</p>
    </main>
  );
}
