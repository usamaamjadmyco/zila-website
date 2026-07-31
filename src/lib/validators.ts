import { z } from "zod";

export const customizationSchema = z
  .object({
    measurements: z
      .array(
        z.object({
          label: z.string().min(1).max(40),
          value: z.string().max(20),
        }),
      )
      .max(10)
      .optional(),
    instructions: z.string().max(1000).optional().or(z.literal("")),
  })
  .optional();

export const checkoutSchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  address: z.string().min(8, "Please enter your complete address").max(300),
  city: z.string().min(2, "Please enter your city").max(80),
  note: z.string().max(500).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
        size: z.string().max(10).optional().or(z.literal("")),
        customization: customizationSchema,
      }),
    )
    .min(1, "Your cart is empty"),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const productSchema = z.object({
  name: z.string().min(2, "Name is required").max(150),
  slug: z
    .string()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers and dashes"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().min(1, "Price is required"),
  compareAtPrice: z.coerce.number().min(0).optional(),
  category: z.string().optional().or(z.literal("")),
  images: z.array(z.string().min(1)).min(1, "Add at least one image"),
  sizes: z.array(z.string()),
  fabric: z.string().max(120).optional().or(z.literal("")),
  details: z.array(z.string().max(200)),
  customizationFields: z
    .array(z.string().min(1).max(40))
    .max(10, "At most 10 measurement fields"),
  featured: z.boolean(),
  inStock: z.boolean(),
});
export type ProductInput = z.infer<typeof productSchema>;

export const categorySchema = z.object({
  name: z.string().min(2, "Name is required").max(80),
});

export const heroSchema = z.object({
  images: z
    .array(z.string().min(1))
    .max(2, "The hero section fits at most 2 images"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password"),
});

export const resetRequestSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters").max(100),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });
