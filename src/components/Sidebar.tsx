"use client";

import { userStore } from "@/store/userStore";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LuFiles,
  LuHistory,
  LuMessageSquare,
  LuSettings,
  LuLogOut,
  LuShieldCheck,
  LuX,
  LuMenu,
} from "react-icons/lu";

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = userStore();
  const [open, setOpen] = useState(false);

  const navLinks = [
    {
      name: "Documents",
      path: "/documents",
      icon: LuFiles,
    },
    {
      name: "AI Chats",
      path: "/",
      icon: LuMessageSquare,
    },
    {
      name: "History",
      path: "/history",
      icon: LuHistory,
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed top-4 left-4 z-50 rounded-xl border border-zinc-700 bg-zinc-900 p-2 text-white shadow-lg transition hover:bg-zinc-800 lg:hidden"
        >
          <LuMenu size={28} />
        </button>
      )}

      {/* Overlay */}
      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-72 transform flex-col border-r border-zinc-800 bg-[#0a0a0a] text-sm transition-transform duration-300 md:text-base ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Mobile Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-white lg:hidden"
        >
          <LuX size={26} />
        </button>

        {/* Logo */}
        <div className="border-b border-zinc-800 px-6 py-6">
          <div className="flex items-center">
            <Image src="/logo.png" alt="DocMind AI logo" width={90} height={90} loading="eager" />

            <div>
              <h1 className="text-sm font-bold text-white md:text-lg">DocMind AI</h1>
              <p className="text-xs text-zinc-500">AI Document Assistant</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs tracking-wider text-zinc-500 uppercase">Workspace</p>

          <div className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.path;

              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                    active
                      ? "border border-pink-500/30 bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-white"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <div
                    className={`rounded-lg p-2 ${active ? "bg-pink-500/20" : "bg-zinc-800 group-hover:bg-zinc-700"}`}
                  >
                    <Icon size={18} />
                  </div>

                  <span className="font-medium">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* System */}
          <div className="mt-8">
            <p className="mb-3 px-3 text-xs tracking-wider text-zinc-500 uppercase">System</p>

            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-400 transition-all hover:bg-zinc-900 hover:text-white"
            >
              <div className="rounded-lg bg-zinc-800 p-2">
                <LuSettings size={18} />
              </div>
              Settings
            </Link>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                  pathname.startsWith("/admin")
                    ? "border border-blue-500/30 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <div
                  className={`rounded-lg p-2 ${pathname.startsWith("/admin") ? "bg-blue-500/20" : "bg-zinc-800 group-hover:bg-zinc-700"}`}
                >
                  <LuShieldCheck size={18} />
                </div>

                <span className="font-medium">Admin</span>
              </Link>
            )}
          </div>
        </nav>

        {/* User */}
        <div className="border-t border-zinc-800 p-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-white">
                {user?.name?.charAt(0)}
              </div>

              <div className="overflow-hidden">
                <p className="truncate font-medium text-white">{user?.name}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/10 py-2.5 text-red-400 transition-all hover:bg-red-500/20"
            >
              <LuLogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
