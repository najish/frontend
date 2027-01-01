import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "../../components/auth/AuthInput";
import { loginSchema } from "../../validations/authSchema";
import { login } from "../../features/auth/authSlice";
import "./Auth.css";
const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        setSubmitError("");
        try {
            await dispatch(login({
                email: data.email,
                password: data.password,
            })).unwrap();
            navigate("/");
        } catch (error) {
            setSubmitError(typeof error === "string" ? error : "Login failed. Please try again.");
        }
    };


    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-heading">
                    <h1>Welcome Back</h1>
                    <p>Sign in to continue shopping with us.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    {submitError && <p className="auth-submit-message error" role="alert">{submitError}</p>}
                    <AuthInput
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        register={register("email")}
                        error={errors.email?.message}
                    />

                    <AuthInput
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        register={register("password")}
                        error={errors.password?.message}
                        rightElement={
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        }
                    />

                    <div className="auth-options">
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <Link to="/forgot-password">
                            Forgot password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <Link to="/register"> Create account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
