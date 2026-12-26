import { beforeEach, describe, expect, it } from "vitest";
import reducer, { clearAuthError, login, logout, updateCustomer } from "./authSlice";

describe("authSlice", () => {
    beforeEach(() => localStorage.clear());

    it("stores customer and token after a successful login", () => {
        const customer = { id: 3, fullName: "Test User" };
        const state = reducer(undefined, login.fulfilled({ customer, accessToken: "token" }));
        expect(state).toMatchObject({ customer, accessToken: "token", isAuthenticated: true, status: "authenticated" });
        expect(localStorage.getItem("customer")).toBe(JSON.stringify(customer));
    });

    it("records and clears a login error", () => {
        const failed = reducer(undefined, login.rejected(null, "request", undefined, "Invalid credentials"));
        expect(failed.error).toBe("Invalid credentials");
        expect(reducer(failed, clearAuthError()).error).toBeNull();
    });

    it("updates customer details and clears auth on logout", () => {
        const initial = { customer: { fullName: "Before" }, accessToken: "token", isAuthenticated: true, status: "authenticated" };
        const updated = reducer(initial, updateCustomer({ fullName: "After" }));
        expect(updated.customer.fullName).toBe("After");
        expect(reducer(updated, logout.fulfilled())).toMatchObject({ customer: null, accessToken: null, isAuthenticated: false, status: "unauthenticated" });
    });
});
