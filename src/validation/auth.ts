import { z } from "zod";

const userValidationSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .regex(/^[A-Za-z\s]+$/, "Name must contain only alphabets and spaces"),

    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must not exceed 20 characters")
      .regex(
        /^[a-zA-Z0-9@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/,
        "Username can only contain alphanumeric characters and special characters"
      ),

    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),

    phone: z
      .string()
      .min(1, "Phone number is required")
      .regex(
        /^\+[1-9]\d{1,14}$/,
        "Phone number must include country code (e.g., +1234567890)"
      ),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(50, "Password must not exceed 50 characters")
      .regex(
        /^[a-zA-Z0-9@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/,
        "Password can only contain alphanumeric characters and special characters"
      ),

    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password !== data.username, {
    message: "Password cannot be the same as username",
    path: ["password"],
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const loginValidationSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type UserFormData = z.infer<typeof userValidationSchema>;
type LoginFormData = z.infer<typeof loginValidationSchema>;

export { userValidationSchema, loginValidationSchema };
export type { UserFormData, LoginFormData };
