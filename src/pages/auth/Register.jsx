import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "../../components/auth/AuthInput";
import { registerSchema } from "../../validations/authSchema";
import { register as registerAccount } from "../../features/auth/authSlice";
import "./Auth.css";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        setSubmitError("");
        try {
            const registerData = { ...data };
            delete registerData.confirmPassword;
            await dispatch(registerAccount(registerData)).unwrap();
            navigate("/");
        } catch (error) {
            setSubmitError(typeof error === "string" ? error : "Registration failed. Please try again.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-heading">
                    <h1>Create Account</h1>
                    <p>Join us and discover something you'll love.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    {submitError && <p className="auth-submit-message error" role="alert">{submitError}</p>}
                    <AuthInput
                        label="Full Name"
                        placeholder="Enter your full name"
                        register={register("fullName")}
                        error={errors.fullName?.message}
                    />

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
                        placeholder="Create a password"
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

                    <AuthInput
                        label="Confirm Password"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        register={register("confirmPassword")}
                        error={errors.confirmPassword?.message}
                        rightElement={
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            >
                                {showConfirmPassword ? "Hide" : "Show"}
                            </button>
                        }
                    />

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account?
                    <Link to="/login"> Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
