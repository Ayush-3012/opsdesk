import type { NextFunction, Request, Response } from "express";
import * as z from "zod"

export const registerUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email"),
  password: z.string()
  .min(6, "Password must be at least 6 characters long")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
})

export const loginUserSchema = registerUserSchema.pick({email: true}).extend({
  password: z.string().min(1, "Password is required")
})

export const activationSchema = z.object({
    token: z.string().min(1, "Activation token is required")
});

export const userIdParamsSchema = z.object({
  id: z.string()
      .regex(/^[1-9]\d*$/, "Invalid User ID")
      .refine((id) => Number.isSafeInteger(Number(id)), "Invalid User ID"),
})