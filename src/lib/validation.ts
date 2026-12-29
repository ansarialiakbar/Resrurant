import { z } from "zod";

export const reservationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s\-()]{10,15}$/,
      "Please enter a valid 10–15 digit phone number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  date: z
    .string()
    .min(1, "Please select a reservation date.")
    .refine((value) => {
      const selected = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return !Number.isNaN(selected.getTime()) && selected >= today;
    }, "Please choose today or a future date."),
  time: z.string().min(1, "Please select a preferred time slot."),
  guests: z
    .number({ invalid_type_error: "Please select number of guests." })
    .int()
    .min(1, "Minimum 1 guest.")
    .max(20, "For parties larger than 20, please call us directly."),
  specialRequests: z
    .string()
    .trim()
    .max(400, "Please keep special requests under 400 characters.")
    .optional()
    .or(z.literal("")),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;
