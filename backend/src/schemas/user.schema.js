// schemas/auth.schema.js
import { z } from "zod";

export const registerSchema = z.object({
  username: z
  .string({
    required_error: "Username is required",
    invalid_type_error: "Usernam must be a string",
  })
  .trim()
  .min(6, "Username must be at least 6 characters")
  .max(20, "Username must be at most 20 characters"),

  password: z
  .string({
    required_error: "Password is required",
    invalid_type_error: "Password must be a string",
  })
  .trim()
  .min(6, "Password must be at least 6 characters")
  .max(30, "Password must be at most 30 characters"),

  key: z
  .string({
    required_error: "key is required",
    invalid_type_error: "key must be a string",
  })
  .trim()
});

export default registerSchema