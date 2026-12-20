import { z } from "zod";
import { ENQUIRY_TYPES, INTERESTS } from "@/data/site";

// Shared by the form (client) and /api/enquiry (server), so both sides apply the same rules.
// Length caps keep a single enquiry to a sensible size; the messages are the form's existing wording.
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120, "Please enter your name"),
  company: z.string().trim().max(160).optional().default(""),
  email: z.email("Please enter a valid email").max(254, "Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a phone / WhatsApp number")
    .max(40, "Please enter a phone / WhatsApp number")
    // digits with the usual separators: +91 63595 62121, (212) 555-0100, 0044-20-7946-0958
    .regex(/^\+?[\d\s().\-/]{6,40}$/, "Please enter a phone / WhatsApp number")
    .refine(v => (v.match(/\d/g) ?? []).length >= 6, "Please enter a phone / WhatsApp number"),
  country: z.string().trim().min(2, "Please enter your country").max(80, "Please enter your country"),
  type: z.enum(ENQUIRY_TYPES),
  interest: z.enum(INTERESTS, { message: "Please choose a product" }),
  message: z.string().trim().max(2000).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export { HONEYPOT_FIELD } from "./enquiryFields";
