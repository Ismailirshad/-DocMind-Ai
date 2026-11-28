export default function AdminSkeleton() {
  return (
    <main className="min-h-screen bg-black px-6 py-6 text-white lg:px-8">
      {/* Header */}
      <div className="mb-8 space-y-3">
        <div className="h-9 w-48 animate-pulse rounded-lg bg-zinc-800" />
        <div className="h-4 w-72 animate-pulse rounded bg-zinc-900" />
      </div>

      {/* Stats */}
      <div className="mb-10 grid grid-cols-2 gap-5 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            {/* Label */}
            <div className="h-4 w-28 animate-pulse rounded bg-zinc-800" />

            {/* Number */}
            <div className="mt-3 h-9 w-20 animate-pulse rounded bg-zinc-800" />
          </div>
        ))}
      </div>

      {/* Users */}
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
            {/* User */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-zinc-800" />

              <div className="space-y-2">
                {/* Name */}
                <div className="h-5 w-32 animate-pulse rounded bg-zinc-800" />

                {/* Email */}
                <div className="h-4 w-48 animate-pulse rounded bg-zinc-800" />
              </div>
            </div>

            {/* User Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, statIndex) => (
                <div key={statIndex} className="rounded-xl bg-zinc-800/50 p-4 text-center">
                  {/* Label */}
                  <div className="mx-auto h-3 w-16 animate-pulse rounded bg-zinc-700" />

                  {/* Number */}
                  <div className="mx-auto mt-3 h-8 w-12 animate-pulse rounded bg-zinc-700" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
