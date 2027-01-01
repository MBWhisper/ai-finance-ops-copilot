import { z } from "zod";

export const stripeKeySchema = z.object({
  stripeKey: z
    .string()
    .min(10)
    .refine(
      (val) =>
        val.startsWith("rk_live_") ||
        val.startsWith("rk_test_") ||
        val.startsWith("sk_live_") ||
        val.startsWith("sk_test_"),
      {
        message:
          "Stripe key must be a restricted key (rk_live_/rk_test_, recommended) or a secret key (sk_live_/sk_test_)",
      }
    ),
});

export const emailPasswordSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
