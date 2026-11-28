import Image from "next/image";

export default function MainLayoutSkeleton() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="flex animate-pulse items-center gap-1">
        {/* Logo */}
        <Image src="/logo.png" alt="DocMind AI logo" width={110} height={110} loading="eager" />
        {/* App name */}
        <div>
          <h1 className="text-sm font-bold text-white md:text-lg">DocMind AI</h1>
          <p className="text-xs text-zinc-500">AI Document Assistant</p>
        </div>
      </div>
    </div>
  );
}
