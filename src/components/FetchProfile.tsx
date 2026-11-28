"use client";

import { useEffect } from "react";
import { userStore } from "@/store/userStore";
import { usePathname, useRouter } from "next/navigation";
import MainLayoutSkeleton from "./skeltones/MainLayoutSkeleton";

interface FetchProfileProps {
  children: React.ReactNode;
}

export default function FetchProfile({ children }: FetchProfileProps) {
  const { profile, refresh, user, checkingAuth } = userStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkUser = async () => {
      try {
        // Checking whether an access token already exists.
        const { accessToken } = userStore.getState();

        // Only refresh when there is no access token.
        if (!accessToken) {
          const refreshed = await refresh();

          if (!refreshed) {
            return;
          }
        }

        // Verifying the user using the access token.
        await profile();
      } catch (error) {
        console.error("Please login", error);
      }
    };

    checkUser();
  }, [refresh, profile]);

  useEffect(() => {
    if (checkingAuth) return;

    if (pathname === "/auth" && user) {
      router.replace("/");
      return;
    }

    if (pathname !== "/auth" && !user) {
      router.replace("/auth");
    }
  }, [user, checkingAuth, pathname, router]);

  if (pathname === "/auth") {
    return children;
  }

  if (checkingAuth || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <MainLayoutSkeleton />
      </div>
    );
  }

  return children;
}
