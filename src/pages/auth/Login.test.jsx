import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import authReducer from "../../features/auth/authSlice";
import Login from "./Login";
import authService from "../../features/auth/authService";

vi.mock("../../features/auth/authService", () => ({
    default: { login: vi.fn(), register: vi.fn(), getMe: vi.fn(), logout: vi.fn() },
}));

const Location = () => <span data-testid="location">{useLocation().pathname}</span>;

describe("Login", () => {
    it("submits one login request and navigates after success", async () => {
        localStorage.clear();
        authService.login.mockResolvedValue({
            customer: { id: 1, fullName: "Test User", email: "test@example.com" },
            accessToken: "token-123",
        });
        const store = configureStore({ reducer: { auth: authReducer } });

        render(
            <Provider store={store}>
                <MemoryRouter initialEntries={["/login"]}>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/" element={<Location />} />
                    </Routes>
                </MemoryRouter>
            </Provider>,
        );

        fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "test@example.com" } });
        fireEvent.change(screen.getByLabelText("Password"), { target: { value: "password123" } });
        fireEvent.click(screen.getByRole("button", { name: "Sign In" }));

        await waitFor(() => expect(screen.getByTestId("location")).toHaveTextContent("/"));
        expect(authService.login).toHaveBeenCalledTimes(1);
        expect(authService.login).toHaveBeenCalledWith({ email: "test@example.com", password: "password123" });
    });
});
