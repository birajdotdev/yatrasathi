import { Ratelimit } from "@upstash/ratelimit";

import { redis } from "./redis";

export const ratelimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(50, "1m"),
    })
  : undefined;

if (!ratelimit) {
  console.warn(
    "Redis rate limiting is disabled because KV_REST_API_URL or KV_REST_API_TOKEN is not configured."
  );
}
