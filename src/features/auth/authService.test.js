import { beforeEach, describe, expect, it, vi } from "vitest";
import api from "../../services/api";
import authService from "./authService";

vi.mock("../../services/api", () => ({
    default: { post: vi.fn(), get: vi.fn() },
}));

describe("authService", () => {
    beforeEach(() => localStorage.clear());

    it("posts credentials once and stores the returned access token", async () => {
        const response = {
            data: { data: { customer: { id: 1, email: "a@example.com" }, accessToken: "token-123" } },
        };
        api.post.mockResolvedValue(response);

        const result = await authService.login({ email: "a@example.com", password: "password" });

        expect(api.post).toHaveBeenCalledTimes(1);
        expect(api.post).toHaveBeenCalledWith("/auth/login", { email: "a@example.com", password: "password" });
        expect(result.accessToken).toBe("token-123");
        expect(localStorage.getItem("accessToken")).toBe("token-123");
    });

    it("rejects a successful response without an access token", async () => {
        api.post.mockResolvedValue({ data: { data: { customer: {} } } });
        await expect(authService.login({})).rejects.toThrow("Invalid login response");
    });

    it("uses the backend signup endpoint for registration", async () => {
        api.post.mockResolvedValue({ data: { data: { customer: { id: 2 }, accessToken: "signup-token" } } });
        await authService.register({ fullName: "Test User", email: "a@example.com", password: "Password1" });
        expect(api.post).toHaveBeenCalledWith("/auth/signup", {
            fullName: "Test User", email: "a@example.com", password: "Password1",
        });
    });
});
