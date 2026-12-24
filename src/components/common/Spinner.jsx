
import "./Spinner.css";

const Spinner = ({
    size = "medium",
    color = "primary",
    fullScreen = false,
    label = "Loading...",
}) => {
    return (
        <div
            className={`spinner-wrapper ${fullScreen ? "spinner-fullscreen" : ""}`}
            role="status"
            aria-label={label}
        >
            <div
                className={`spinner spinner-${size} spinner-${color}`}
            />
            <span className="spinner-label">{label}</span>
        </div>
    );
};

export default Spinner;
