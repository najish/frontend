import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./authSchema";

describe("auth schemas", () => {
    it("accepts valid login credentials and rejects short passwords", () => {
        expect(loginSchema.safeParse({ email: "a@example.com", password: "password" }).success).toBe(true);
        expect(loginSchema.safeParse({ email: "a@example.com", password: "short" }).success).toBe(false);
    });

    it("requires registration fields and matching passwords", () => {
        const base = { fullName: "Test User", email: "a@example.com", password: "Password1" };
        expect(registerSchema.safeParse({ ...base, confirmPassword: "Password1" }).success).toBe(true);
        expect(registerSchema.safeParse({ ...base, confirmPassword: "different" }).success).toBe(false);
    });
});
