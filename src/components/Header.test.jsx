import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import authReducer from "../features/auth/authSlice";
import Header from "./Header";

describe("Header account menu", () => {
    it("opens the account menu on hover and shows profile, settings, and logout", () => {
        const store = configureStore({
            reducer: { auth: authReducer },
            preloadedState: {
                auth: {
                    customer: { fullName: "Jamie Example", email: "jamie@example.com" },
                    accessToken: "token",
                    isAuthenticated: true,
                    isLoading: false,
                    status: "authenticated",
                    error: null,
                    success: false,
                },
            },
        });

        render(
            <Provider store={store}>
                <MemoryRouter>
                    <Header />
                </MemoryRouter>
            </Provider>,
        );

        const trigger = screen.getByRole("button", { name: "Account menu for Jamie Example" });
        fireEvent.mouseEnter(trigger.parentElement);

        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("menuitem", { name: "Profile" })).toHaveAttribute("href", "/profile");
        expect(screen.getByRole("menuitem", { name: "Settings" })).toHaveAttribute("href", "/settings");
        expect(screen.getByRole("menuitem", { name: "Logout" })).toBeInTheDocument();
    });
});
