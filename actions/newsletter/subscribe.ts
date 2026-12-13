"use server";

import { newsletterSchema } from "@/lib/newsletter";
import type { NewsletterState } from "@/types/newsletter";

export async function subscribe(
  _prevState: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const validatedFields = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      status: "error",
      message: validatedFields.error.issues[0].message,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    status: "success",
    message: "You are subscribed!",
  };
}
