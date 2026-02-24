import Link from "next/link";

export default function Home() {
  const categories = [
    "Appetizers",
    "Main Courses",
    "Desserts",
    "Salads",
    "Soups",
    "Beverages",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
            Share your favorite recipes
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
            Upload recipes, browse by category, and discover dishes from the
            community.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/recipes"
              className="w-full rounded-lg bg-amber-600 px-6 py-3 text-center font-medium text-white hover:bg-amber-700 sm:w-auto"
            >
              Browse recipes
            </Link>
            <Link
              href="/login"
              className="w-full rounded-lg border border-stone-300 bg-white px-6 py-3 text-center font-medium text-stone-700 hover:bg-stone-50 sm:w-auto"
            >
              Sign in to upload
            </Link>
          </div>
        </div>
      </section>

      {/* Search placeholder */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
          <label htmlFor="search" className="sr-only">
            Search recipes
          </label>
          <input
            id="search"
            type="search"
            placeholder="Search recipes..."
            className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            disabled
            aria-label="Search recipes (coming soon)"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-lg font-semibold text-stone-800">
          Browse by category
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((name) => (
            <span
              key={name}
              className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-600"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Recipe grid placeholder */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="text-lg font-semibold text-stone-800">
          Recent recipes
        </h2>
        <p className="mt-2 text-stone-500">
          Recipes will appear here once you connect Supabase.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="aspect-video rounded-lg bg-stone-100" />
              <h3 className="mt-3 font-medium text-stone-800">
                Recipe title placeholder
              </h3>
              <p className="mt-1 text-sm text-stone-500">Category · Author</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-stone-500 sm:px-6">
          Recipe Sharing Platform — Next.js + Supabase (coming soon)
        </div>
      </footer>
    </div>
  );
}
