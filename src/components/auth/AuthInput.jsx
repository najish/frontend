import { useId } from "react";
import "./AuthInput.css";

const AuthInput = ({
    label,
    type = "text",
    placeholder,
    register,
    error,
    rightElement,
}) => {
    const inputId = useId();
    return (
        <div className="auth-input-group">
            <label className="auth-label" htmlFor={inputId}>{label}</label>

            <div className="auth-input-wrapper">
                <input
                    id={inputId}
                    type={type}
                    placeholder={placeholder}
                    className={`auth-input ${error ? "input-error" : ""}`}
                    {...register}
                />

                {rightElement}
            </div>

            {error && (
                <span className="auth-error">{error}</span>
            )}
        </div>
    );
};

export default AuthInput;
