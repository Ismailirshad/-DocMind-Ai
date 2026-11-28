export default function DocumentsSkeleton() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl bg-black px-6 py-6 text-sm text-white md:text-base lg:px-8">
      {/* Header */}
      <div className="mb-10 space-y-3 px-10 sm:px-18 lg:px-0">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-zinc-800" />
        <div className="h-5 w-80 max-w-full animate-pulse rounded bg-zinc-900" />
      </div>

      {/* Search */}
      <div className="relative mb-8 w-full max-w-2xl">
        <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-900 sm:h-14" />
      </div>

      {/* Upload section */}
      <div className="mb-10 rounded-3xl border-2 border-dashed border-zinc-800 bg-zinc-950 p-4 sm:p-6 lg:p-8">
        {/* Upload box */}
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/60 px-4 py-10">
          {/* Upload icon */}
          <div className="h-16 w-16 animate-pulse rounded-2xl bg-zinc-800" />

          {/* Title */}
          <div className="mt-4 h-6 w-40 animate-pulse rounded bg-zinc-800" />

          {/* Description */}
          <div className="mt-2 h-4 w-56 animate-pulse rounded bg-zinc-800" />

          {/* PDF badge */}
          <div className="mt-3 h-6 w-20 animate-pulse rounded-full bg-zinc-800" />
        </div>

        {/* Form */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 py-4 lg:grid-cols-2 xl:grid-cols-3">
          <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-900" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-900" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-900" />
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900 p-4"
          />
        ))}
      </div>

      {/* Recent Documents */}
      <div>
        {/* Heading */}
        <div className="mb-5 flex items-center justify-between">
          <div className="h-7 w-52 animate-pulse rounded bg-zinc-800" />
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              {/* Icon + badge */}
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 animate-pulse rounded bg-zinc-800" />
                <div className="h-6 w-12 animate-pulse rounded-full bg-zinc-800" />
              </div>

              {/* Title */}
              <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-zinc-800" />

              {/* Details */}
              <div className="mt-4 space-y-2">
                <div className="h-3 w-20 animate-pulse rounded bg-zinc-800" />
                <div className="h-3 w-28 animate-pulse rounded bg-zinc-800" />
              </div>

              {/* Buttons */}
              <div className="mt-5 flex gap-2">
                <div className="h-9 flex-1 animate-pulse rounded-lg bg-zinc-800" />
                <div className="h-9 flex-1 animate-pulse rounded-lg bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
