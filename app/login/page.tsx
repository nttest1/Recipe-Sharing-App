import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold text-stone-900">Sign in</h1>
      <p className="mt-2 text-stone-600">
        Supabase authentication will be added next.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-amber-600 hover:underline"
      >
        ← Back to home
      </Link>
    </div>
  );
}
