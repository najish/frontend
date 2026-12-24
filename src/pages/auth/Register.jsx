import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "../../components/auth/AuthInput";
import { registerSchema } from "../../validations/authSchema";
import "./Auth.css";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        const { confirmPassword, ...registerData } = data;

        console.log("Registration data:", registerData);

        // Registration API integration will go here.
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-heading">
                    <h1>Create Account</h1>
                    <p>Join us and discover something you'll love.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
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