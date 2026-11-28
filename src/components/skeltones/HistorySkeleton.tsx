export default function HistorySkeleton() {
  return (
    <main className="min-h-screen bg-black px-6 py-6 text-white lg:px-8">
      {/* Header */}
      <div className="mb-8 space-y-3">
        <div className="h-9 w-44 animate-pulse rounded-lg bg-zinc-800" />
        <div className="h-4 w-72 animate-pulse rounded bg-zinc-900" />
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="h-14 w-full animate-pulse rounded-xl bg-zinc-900" />
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 sm:p-5">
            <div className="h-4 w-24 animate-pulse rounded bg-zinc-800" />

            <div className="mt-3 h-8 w-16 animate-pulse rounded bg-zinc-800" />
          </div>
        ))}
      </div>

      {/* History List */}
      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            {/* Document title */}
            <div className="flex items-start gap-2">
              <div className="h-5 w-5 animate-pulse rounded bg-zinc-800" />

              <div className="h-5 w-40 animate-pulse rounded bg-zinc-800" />
            </div>

            {/* Chat info */}
            <div className="flex gap-4 py-3">
              <div className="h-4 w-24 animate-pulse rounded bg-zinc-800" />

              <div className="h-4 w-20 animate-pulse rounded bg-zinc-800" />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <div className="h-10 flex-1 animate-pulse rounded-lg bg-zinc-800" />

              <div className="h-10 flex-1 animate-pulse rounded-lg bg-zinc-800" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
