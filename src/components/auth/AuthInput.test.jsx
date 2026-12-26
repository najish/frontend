import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import AuthInput from "./AuthInput";

describe("AuthInput", () => {
    it("connects its label to the input and displays validation errors", () => {
        render(<AuthInput label="Email Address" type="email" register={{ name: "email" }} error="Enter a valid email address" />);
        expect(screen.getByLabelText("Email Address")).toHaveAttribute("type", "email");
        expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    });
});
