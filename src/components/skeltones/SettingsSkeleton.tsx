export default function SettingsSkeleton() {
  return (
    <main className="min-h-screen bg-black px-6 py-6 text-white lg:px-8">
      {/* Header */}
      <div className="mb-8 space-y-3">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-zinc-800" />

        <div className="h-5 w-80 max-w-full animate-pulse rounded bg-zinc-900" />
      </div>

      {/* Profile Card */}
      <div className="relative">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
          {/* Gradient Header */}
          <div className="bg-zinc-900 p-5 md:p-10">
            <div className="flex items-start justify-between gap-4">
              {/* User */}
              <div className="flex items-center gap-6">
                {/* Avatar */}
                <div className="h-12 w-12 shrink-0 animate-pulse rounded-full bg-zinc-800 md:h-28 md:w-28" />

                <div className="space-y-3">
                  {/* Name */}
                  <div className="h-6 w-32 animate-pulse rounded bg-zinc-800 md:h-9 md:w-48" />

                  {/* Email */}
                  <div className="h-4 w-40 animate-pulse rounded bg-zinc-800 md:w-60" />

                  {/* Active workspace */}
                  <div className="h-7 w-28 animate-pulse rounded-full bg-zinc-800 md:w-36" />
                </div>
              </div>

              {/* Right side */}
              <div className="hidden space-y-2 text-right sm:block">
                <div className="ml-auto h-4 w-20 animate-pulse rounded bg-zinc-800" />
                <div className="ml-auto h-7 w-28 animate-pulse rounded bg-zinc-800" />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="p-8">
            {/* Heading */}
            <div className="mb-6 h-6 w-40 animate-pulse rounded bg-zinc-800" />

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                  {/* Icon */}
                  <div className="h-9 w-9 animate-pulse rounded bg-zinc-800" />

                  {/* Label */}
                  <div className="mt-4 h-4 w-24 animate-pulse rounded bg-zinc-800" />

                  {/* Number */}
                  <div className="mt-3 h-8 w-16 animate-pulse rounded bg-zinc-800" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
