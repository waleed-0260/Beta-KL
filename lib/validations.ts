import { z } from "zod";

export const reservationSchema = z
  .object({
    name: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.email("Please enter a valid email"),
    date: z.date({ error: "Please select a date" }),
    mealTime: z.enum(["Breakfast", "Lunch", "Afternoon Tea", "Dinner"]),
    timeSlot: z.string().min(1, "Please select a time slot"),
    partySize: z.string().min(1, "Please select a party size"),
    occasion: z.string().optional(),
    requests: z.string().optional(),
  })
  .refine((data) => data.date.getDay() !== 1, {
    message: "Beta KL is closed on Mondays — please choose another date",
    path: ["date"],
  });

export type ReservationValues = z.infer<typeof reservationSchema>;

export const checkoutSchema = z
  .object({
    name: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.email("Please enter a valid email"),
    fulfillment: z.enum(["pickup", "delivery"]),
    street: z.string().optional(),
    unit: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    date: z.date({ error: "Please select a date" }),
    time: z.string().min(1, "Please select a time"),
    instructions: z.string().optional(),
    payment: z.enum(["counter", "card"]),
  })
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.street && data.street.length > 3),
    { message: "Street address is required for delivery", path: ["street"] }
  )
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.city && data.city.length > 1),
    { message: "City is required for delivery", path: ["city"] }
  )
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.postcode && data.postcode.length > 3),
    { message: "Postcode is required for delivery", path: ["postcode"] }
  );

export type CheckoutValues = z.infer<typeof checkoutSchema>;
