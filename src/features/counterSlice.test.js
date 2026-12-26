import { describe, expect, it } from "vitest";
import reducer, { decrement, increment, reset } from "./counterSlice";

describe("counterSlice", () => {
    it("increments and decrements the count", () => {
        const state = reducer(reducer(undefined, increment()), decrement());
        expect(state.count).toBe(0);
    });

    it("resets a nonzero count", () => {
        expect(reducer({ count: 8 }, reset()).count).toBe(0);
    });
});
