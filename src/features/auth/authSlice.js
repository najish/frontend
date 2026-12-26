
import {
    createSlice,
    createAsyncThunk,
} from "@reduxjs/toolkit";

import authService from "./authService";

// Initial authentication state
const initialState = {
    accessToken: localStorage.getItem("accessToken") || null,
    customer: (() => {
        try {
            return JSON.parse(localStorage.getItem("customer") || "null");
        } catch {
            return null;
        }
    })(),

    isAuthenticated: Boolean(localStorage.getItem("accessToken")),
    isLoading: false,

    status: localStorage.getItem("accessToken")
        ? "loading"
        : "unauthenticated",

    error: null,
    success: false,
};


// ========================================
// LOGIN
// ========================================

export const login = createAsyncThunk(
    "auth/login",
    async (userData, thunkAPI) => {
        try {
            return await authService.login(userData);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );
        }
    }
);


// ========================================
// REGISTER
// ========================================

export const register = createAsyncThunk(
    "auth/register",
    async (userData, thunkAPI) => {
        try {
            return await authService.register(userData);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        }
    }
);


// ========================================
// GET CUSTOMER PROFILE
// ========================================

export const getMe = createAsyncThunk(
    "auth/getMe",
    async (_, thunkAPI) => {
        try {
            return await authService.getMe();
        } catch (error) {
            return thunkAPI.rejectWithValue({
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to fetch profile",
                unauthorized: error.response?.status === 401,
            });
        }
    }
);


// ========================================
// LOGOUT
// ========================================

export const logout = createAsyncThunk(
    "auth/logout",
    async () => {
        await authService.logout();
    }
);


// ========================================
// AUTH SLICE
// ========================================

const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        // Clear authentication error
        clearAuthError: (state) => {
            state.error = null;
        },

        // Clear success message
        clearAuthSuccess: (state) => {
            state.success = false;
        },

        // Update customer details
        updateCustomer: (state, action) => {
            if (state.customer) {
                state.customer = {
                    ...state.customer,
                    ...action.payload,
                };
            }
        },

    },

    extraReducers: (builder) => {

        builder

            // LOGIN PENDING
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.success = false;
            })

            // LOGIN SUCCESS
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;

                state.customer = action.payload.customer;
                state.accessToken = action.payload.accessToken;
                localStorage.setItem("customer", JSON.stringify(action.payload.customer));

                state.isAuthenticated = true;
                state.status = "authenticated";

                state.error = null;
                state.success = true;
            })

            // LOGIN FAILED
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || "Login failed";
                state.success = false;
            })


            // REGISTER PENDING
            .addCase(register.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.success = false;
            })

            // REGISTER SUCCESS
            .addCase(register.fulfilled, (state, action) => {
                state.isLoading = false;

                state.customer = action.payload.customer;
                state.accessToken = action.payload.accessToken;
                localStorage.setItem("customer", JSON.stringify(action.payload.customer));

                state.isAuthenticated = true;
                state.status = "authenticated";

                state.error = null;
                state.success = true;
            })

            // REGISTER FAILED
            .addCase(register.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || "Registration failed";
                state.success = false;
            })


            // GET ME PENDING
            .addCase(getMe.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })

            // GET ME SUCCESS
            .addCase(getMe.fulfilled, (state, action) => {
                state.customer = action.payload;

                state.isAuthenticated = true;
                state.status = "authenticated";

                state.error = null;
            })

            // GET ME FAILED
            .addCase(getMe.rejected, (state, action) => {
                state.customer = null;
                state.isAuthenticated = false;
                state.status = "unauthenticated";

                state.error = action.payload?.message || action.payload;

                if (action.payload?.unauthorized) {
                    state.accessToken = null;
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("customer");
                }
            })


            // LOGOUT SUCCESS
            .addCase(logout.fulfilled, (state) => {
                state.customer = null;
                state.accessToken = null;
                localStorage.removeItem("customer");

                state.isAuthenticated = false;
                state.status = "unauthenticated";

                state.isLoading = false;
                state.error = null;
                state.success = false;
            });

    },

});


// Export synchronous actions
export const {
    clearAuthError,
    clearAuthSuccess,
    updateCustomer,
} = authSlice.actions;

// Export reducer
export default authSlice.reducer;
