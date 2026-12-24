import "./AuthInput.css";

const AuthInput = ({
    label,
    type = "text",
    placeholder,
    register,
    error,
    rightElement,
}) => {
    return (
        <div className="auth-input-group">
            <label className="auth-label">{label}</label>

            <div className="auth-input-wrapper">
                <input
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