import { describe, expect, it } from "vitest";
import reducer, { addToCart, clearCart, decreaseQuantity, increaseQuantity, removeFromCart, updateQuantity } from "./cartSlice";

const headphones = { productId: 7, name: "Headphones", price: 100 };

describe("cartSlice", () => {
    it("adds products, merges duplicates, and calculates totals", () => {
        let state = reducer(undefined, addToCart(headphones));
        state = reducer(state, addToCart({ ...headphones, quantity: 2 }));
        expect(state).toMatchObject({ totalItems: 3, totalAmount: 300 });
        expect(state.items).toHaveLength(1);
    });

    it("updates quantities without allowing a decrease below one", () => {
        let state = reducer(undefined, addToCart(headphones));
        state = reducer(state, decreaseQuantity(7));
        state = reducer(state, increaseQuantity(7));
        state = reducer(state, updateQuantity({ productId: 7, quantity: 4 }));
        expect(state).toMatchObject({ totalItems: 4, totalAmount: 400 });
    });

    it("removes items and clears totals", () => {
        let state = reducer(undefined, addToCart(headphones));
        state = reducer(state, removeFromCart(7));
        expect(state.totalItems).toBe(0);
        state = reducer(state, addToCart(headphones));
        expect(reducer(state, clearCart())).toMatchObject({ items: [], totalItems: 0, totalAmount: 0 });
    });
});
