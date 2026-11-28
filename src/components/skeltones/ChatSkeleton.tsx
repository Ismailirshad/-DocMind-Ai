export default function ChatSkeleton() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 px-5 py-6">
        <div className="mx-auto max-w-4xl space-y-3">
          <div className="h-7 w-64 animate-pulse rounded-lg bg-zinc-800" />

          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-zinc-900" />
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-hidden px-5">
        <div className="mx-auto max-w-4xl space-y-8 py-8">
          {/* User message */}
          <div className="flex justify-end">
            <div className="flex w-full max-w-2xl flex-col items-end gap-2">
              <div className="h-3 w-24 animate-pulse rounded bg-zinc-800" />

              <div className="h-16 w-3/4 animate-pulse rounded-2xl bg-zinc-800" />
            </div>
          </div>

          {/* AI message */}
          <div className="flex justify-start">
            <div className="w-full max-w-2xl">
              <div className="h-24 w-full animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900" />
            </div>
          </div>

          {/* User message */}
          <div className="flex justify-end">
            <div className="flex w-full max-w-2xl justify-end">
              <div className="h-14 w-1/2 animate-pulse rounded-2xl bg-zinc-800" />
            </div>
          </div>

          {/* AI message */}
          <div className="flex justify-start">
            <div className="w-full max-w-2xl">
              <div className="h-32 w-full animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900" />
            </div>
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="p-5">
        <div className="mx-auto max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
          {/* Select */}
          <div className="h-11 w-full animate-pulse rounded-lg bg-zinc-800" />

          {/* Textarea + button */}
          <div className="mt-3 flex items-end gap-3">
            <div className="h-16 flex-1 animate-pulse rounded-lg bg-zinc-800" />

            <div className="h-12 w-24 animate-pulse rounded-xl bg-zinc-800" />
          </div>

          {/* Footer */}
          <div className="mt-3 flex justify-between">
            <div className="h-3 w-44 animate-pulse rounded bg-zinc-800" />
            <div className="h-3 w-20 animate-pulse rounded bg-zinc-800" />
          </div>
        </div>
      </div>
    </main>
  );
}
