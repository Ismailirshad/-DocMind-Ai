import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "./redis";

export const loginLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(5, "1 m"),
  prefix: "docmind:login",
});

export const registerLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(3, "1 m"),
  prefix: "docmind:register",
});

export const refreshLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(10, "1 m"),
  prefix: "docmind:refresh",
});

export const uploadLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(5, "1 m"),
  prefix: "docmind:upload",
});

export const chatLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(10, "1 m"),
  prefix: "docmind:chat",
});

export const historyLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(30, "1 m"),
  prefix: "docmind:history",
});

export const documentLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(20, "1 m"),
  prefix: "docmind:document",
});

export const profileLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(20, "1 m"),
  prefix: "docmind:profile",
});
