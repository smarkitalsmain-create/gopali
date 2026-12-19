import { z } from "zod";
import { contactPurposes } from "@/content/contact";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  organisation: z.string().trim().max(150, "Please keep this under 150 characters.").optional().or(z.literal("")),
  purpose: z.enum(contactPurposes, { message: "Please choose a purpose." }),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I can understand your message.")
    .max(4000, "Please keep your message under 4,000 characters."),
  /** Honeypot. Real visitors never see or fill this field. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Timestamp when the form was rendered, used to reject instant bot submissions. */
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;
