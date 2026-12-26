import { z } from "zod";
import type { NewsletterState } from "@/types/newsletter";

const emailSchema = z.email("Enter a valid email address.");

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(320, "Enter a valid email address.")
    .pipe(emailSchema),
});

export const initialNewsletterState: NewsletterState = {
  status: "idle",
  message: "",
};
