import { z } from "zod";

export const outputVariantSchema = z.enum(["balanced", "creative", "professional", "direct"]);

export const generateRequestSchema = z.object({
  toolSlug: z.string().regex(/^[a-z0-9-]+$/).min(3).max(80),
  input: z.string().min(3).max(1200),
  variant: outputVariantSchema.optional().default("balanced"),
  honeypot: z.string().optional().default("")
});

export const telemetryEventSchema = z.object({
  eventName: z.enum([
    "generate_clicked",
    "generate_success",
    "generate_error",
    "copy_output",
    "variant_changed",
    "history_used"
  ]),
  toolSlug: z.string().regex(/^[a-z0-9-]+$/).min(3).max(80).optional(),
  mode: z.enum(["live", "demo"]).optional(),
  detail: z.string().max(200).optional()
});