
import api from "../../services/api";

const authService = {

    // ====================================
    // LOGIN
    // ====================================

    login: async (userData) => {

        const response = await api.post(
            "/auth/login",
            userData
        );

        const { customer, accessToken } = response.data.data;

        if (!customer || !accessToken) {
            throw new Error("Invalid login response");
        }

        // Store access token
        localStorage.setItem("accessToken", accessToken);

        return {
            customer,
            accessToken,
        };
    },


    // ====================================
    // REGISTER
    // ====================================

    register: async (userData) => {

        const response = await api.post(
            "/auth/signup",
            userData
        );

        const { customer, accessToken } = response.data.data;

        if (!customer || !accessToken) {
            throw new Error("Invalid registration response");
        }

        // Store access token
        localStorage.setItem("accessToken", accessToken);

        return {
            customer,
            accessToken,
        };
    },


    // ====================================
    // GET LOGGED-IN CUSTOMER
    // ====================================

    getMe: async () => {

        const response = await api.get("/auth/me");

        return response.data.data.customer;
    },


    // ====================================
    // LOGOUT
    // ====================================

    logout: async () => {

        try {
            // Optional backend logout endpoint.
            // Change this endpoint if your backend supports token revocation.
            // await api.post("/auth/logout");

        } finally {
            localStorage.removeItem("accessToken");
        }
    },

};

export default authService;
