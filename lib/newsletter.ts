import { z } from "zod";
import type { NewsletterState } from "@/types/newsletter";

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address.").trim(),
});

export const initialNewsletterState: NewsletterState = {
  status: "idle",
  message: "",
};
