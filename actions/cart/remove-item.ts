"use server";

import { z } from "zod";
import { revalidateTag } from "next/cache";

const removeItemSchema = z.object({
  itemId: z.string().min(1),
});

export type RemoveCartItemResult = { ok: true } | { ok: false; error: string };

export async function removeCartItem(input: {
  itemId: string;
}): Promise<RemoveCartItemResult> {
  const parsed = removeItemSchema.safeParse(input);

  if (!parsed.success) {
    console.error("removeCartItem failed", parsed.error);

    return { ok: false, error: "Couldn't remove the item. Please try again." };
  }

  try {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    revalidateTag("cart", "max");

    return { ok: true };
  } catch (error) {
    console.error("removeCartItem failed", error);

    return {
      ok: false,
      error: "Couldn't remove the item. Please try again.",
    };
  }
}
