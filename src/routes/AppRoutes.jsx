import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import About from "../pages/About";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Counter from "../pages/Counter";
import Test from "../pages/Test";
import AccountPage from "../pages/AccountPage";
import Profile from "../pages/Profile";


const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/counter" element={<Counter />} />
                <Route path="/test" element={<Test />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Profile />} />
                <Route
                    path="/products/:productId"
                    element={<ProductDetails />}
                />
                <Route path="*" element={<h1>Page not found</h1>} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
