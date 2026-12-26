import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalItems: 0,
    totalAmount: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,

    reducers: {

        // Add product to cart
        addToCart: (state, action) => {
            const product = action.payload;

            const existingItem = state.items.find(
                (item) => item.productId === product.productId
            );

            if (existingItem) {
                existingItem.quantity += product.quantity || 1;
            } else {
                state.items.push({
                    ...product,
                    quantity: product.quantity || 1,
                });
            }

            cartSlice.caseReducers.calculateCart(state);
        },

        // Remove product from cart
        removeFromCart: (state, action) => {
            const productId = action.payload;

            state.items = state.items.filter(
                (item) => item.productId !== productId
            );

            cartSlice.caseReducers.calculateCart(state);
        },

        // Increase quantity
        increaseQuantity: (state, action) => {
            const productId = action.payload;

            const item = state.items.find(
                (item) => item.productId === productId
            );

            if (item) {
                item.quantity += 1;
            }

            cartSlice.caseReducers.calculateCart(state);
        },

        // Decrease quantity
        decreaseQuantity: (state, action) => {
            const productId = action.payload;

            const item = state.items.find(
                (item) => item.productId === productId
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }

            cartSlice.caseReducers.calculateCart(state);
        },

        // Update quantity
        updateQuantity: (state, action) => {
            const { productId, quantity } = action.payload;

            const item = state.items.find(
                (item) => item.productId === productId
            );

            if (item && quantity > 0) {
                item.quantity = quantity;
            }

            cartSlice.caseReducers.calculateCart(state);
        },

        // Calculate cart totals
        calculateCart: (state) => {
            state.totalItems = state.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

            state.totalAmount = state.items.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            );
        },

        // Clear cart
        clearCart: (state) => {
            state.items = [];
            state.totalItems = 0;
            state.totalAmount = 0;
        },

    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    calculateCart,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;