import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner", () => {
    it("exposes a loading status with the supplied label", () => {
        render(<Spinner size="small" fullScreen label="Loading products" />);
        expect(screen.getByRole("status", { name: "Loading products" })).toBeInTheDocument();
        expect(screen.getByText("Loading products")).toBeInTheDocument();
    });
});
