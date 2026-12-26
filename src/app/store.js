import { configureStore } from '@reduxjs/toolkit';

import counterReducer from '../features/counterSlice';
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        auth: authReducer,
        cart: cartReducer,
    },

    devTools: import.meta.env.DEV,
});