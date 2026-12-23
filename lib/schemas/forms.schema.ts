import { z } from "zod";

export const profileFormSchema = z.object({
  fullName: z.string().trim().min(2, "Enter at least 2 characters.").max(60),
  email: z.string().trim().email("Enter a valid email address."),
  role: z.string().min(1, "Select a workspace role."),
  backdrop: z.string().min(1, "Select a preferred backdrop."),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters.").max(240),
  notifications: z.boolean(),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;

export const tokenPresetFormSchema = z.object({
  presetName: z
    .string()
    .trim()
    .min(3, "Preset name must be at least 3 characters.")
    .max(40, "Keep preset names under 40 characters."),
  otpCode: z.string().regex(/^\d{6}$/, "Enter the 6-digit verification code."),
  sliderOpacity: z.number().min(0.05).max(0.95),
  termsAccepted: z.boolean().refine((val) => val, {
    message: "Please confirm you want to export tokens locally.",
  }),
});

export type TokenPresetFormValues = z.infer<typeof tokenPresetFormSchema>;

export const contactSupportFormSchema = z.object({
  subject: z.string().trim().min(4, "Subject must be at least 4 characters.").max(80),
  priority: z.enum(["low", "medium", "high"]),
  message: z.string().trim().min(12, "Describe the issue in at least 12 characters.").max(500),
});

export type ContactSupportFormValues = z.infer<typeof contactSupportFormSchema>;
