import Link from "next/link";

export default function RecipesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold text-stone-900">Browse recipes</h1>
      <p className="mt-2 text-stone-600">
        Recipe list will appear here after Supabase is connected.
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
