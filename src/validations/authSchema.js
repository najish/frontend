import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Enter a valid email address"),

    password: z
        .string()
        .min(8, "Password must contain at least 8 characters"),
});

export const registerSchema = z
    .object({
        fullName: z
            .string()
            .trim()
            .min(3, "Name must contain at least 3 characters"),

        email: z
            .string()
            .email("Enter a valid email address"),

        password: z
            .string()
            .min(8, "Password must contain at least 8 characters")
            .regex(/[A-Z]/, "Include at least one uppercase letter")
            .regex(/[0-9]/, "Include at least one number"),

        confirmPassword: z
            .string()
            .min(1, "Please confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });