"use server";

import { headers } from "next/headers";
import { newsletterSchema } from "@/lib/newsletter";
import type { NewsletterState } from "@/types/newsletter";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_TRACKED_CLIENTS = 1_000;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

const getClientIdentifier = async () => {
  try {
    const requestHeaders = await headers();
    const forwardedFor = requestHeaders.get("x-forwarded-for");
    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      requestHeaders.get("x-real-ip")?.trim() ||
      "unknown";

    return ip.slice(0, 128);
  } catch {
    return "unknown";
  }
};

const consumeRateLimit = (clientId: string) => {
  const now = Date.now();
  const current = rateLimitStore.get(clientId);

  if (!current || current.resetAt <= now) {
    if (rateLimitStore.size >= MAX_TRACKED_CLIENTS) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (typeof oldestKey === "string") {
        rateLimitStore.delete(oldestKey);
      }
    }

    rateLimitStore.set(clientId, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });

    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
};

export async function subscribe(
  _prevState: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const clientId = await getClientIdentifier();

  if (!consumeRateLimit(clientId)) {
    return {
      status: "error",
      message: "Too many requests. Please try again later.",
    };
  }

  const emailValue = formData.get("email");
  const validatedFields = newsletterSchema.safeParse({
    email: typeof emailValue === "string" ? emailValue : "",
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      message:
        validatedFields.error.issues[0]?.message ??
        "Enter a valid email address.",
    };
  }

  return {
    status: "success",
    message: "You are subscribed!",
  };
}
