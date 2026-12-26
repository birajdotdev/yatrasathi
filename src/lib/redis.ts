import { Redis } from "@upstash/redis";

import { env } from "@/env";

export const redis =
  env.KV_REST_API_URL && env.KV_REST_API_TOKEN
    ? new Redis({
        url: env.KV_REST_API_URL,
        token: env.KV_REST_API_TOKEN,
      })
    : undefined;
