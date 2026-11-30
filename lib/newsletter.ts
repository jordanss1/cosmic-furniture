import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address.").trim(),
});

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialNewsletterState: NewsletterState = {
  status: "idle",
  message: "",
};
