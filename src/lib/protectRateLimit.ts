import { NextResponse } from "next/server";
import type { Ratelimit } from "@upstash/ratelimit";

export async function protectRateLimit(limiter: Ratelimit, identifier: string) {
  const { success } = await limiter.limit(identifier);

  if (!success) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please try again later.",
      },
      { status: 429 },
    );
  }

  return null;
}
