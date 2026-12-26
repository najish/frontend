
import { useDispatch, useSelector } from "react-redux";

import {
    increment,
    decrement,
    reset,
} from "../features/counterSlice";

import {
    logout,
    clearAuthError,
} from "../features/auth/authSlice";

import {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} from "../features/cart/cartSlice";

import "./Test.css";

const Test = () => {

    const dispatch = useDispatch();

    // Complete global Redux state
    const globalState = useSelector((state) => state);

    // Counter state
    const { count } = globalState.counter;

    // Authentication state
    const {
        customer,
        accessToken,
        isAuthenticated,
        isLoading,
        status,
        error,
    } = globalState.auth;

    // Cart state
    const {
        items,
        totalItems,
        totalAmount,
    } = globalState.cart;


    // ====================================
    // COUNTER HANDLERS
    // ====================================

    const handleIncrement = () => {
        dispatch(increment());
    };

    const handleDecrement = () => {
        dispatch(decrement());
    };

    const handleReset = () => {
        dispatch(reset());
    };


    // ====================================
    // AUTH HANDLERS
    // ====================================

    const handleLogout = async () => {
        try {
            await dispatch(logout()).unwrap();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    const handleClearError = () => {
        dispatch(clearAuthError());
    };


    // ====================================
    // CART HANDLERS
    // ====================================

    const handleAddProduct = () => {

        dispatch(addToCart({
            productId: 101,
            name: "Wireless Headphones",
            price: 1999,
            image: "/images/headphones.jpg",
            quantity: 1,
        }));

    };

    const handleRemoveProduct = (productId) => {
        dispatch(removeFromCart(productId));
    };


    // ====================================
    // JSX
    // ====================================

    return (

        <main className="test-page">

            <div className="test-container">

                <header className="test-header">

                    <div>
                        <span className="test-eyebrow">
                            DEVELOPMENT TOOLS
                        </span>

                        <h1>Redux State Dashboard</h1>

                        <p>
                            Test, inspect and manage your application's
                            global state.
                        </p>
                    </div>

                    <span className="test-status">
                        Development Mode
                    </span>

                </header>


                <div className="test-grid">


                    {/* COUNTER */}

                    <section className="test-card">

                        <div className="test-card-header">
                            <div>
                                <span className="test-card-label">
                                    REDUX SLICE
                                </span>

                                <h2>Counter State</h2>
                            </div>
                        </div>

                        <div className="counter-display">

                            <span>Current Count</span>

                            <h3>{count}</h3>

                        </div>

                        <div className="test-actions">

                            <button
                                className="test-btn btn-primary"
                                onClick={handleIncrement}
                            >
                                + Increment
                            </button>

                            <button
                                className="test-btn btn-secondary"
                                onClick={handleDecrement}
                            >
                                - Decrement
                            </button>

                            <button
                                className="test-btn btn-outline"
                                onClick={handleReset}
                            >
                                Reset
                            </button>

                        </div>

                    </section>


                    {/* AUTHENTICATION */}

                    <section className="test-card">

                        <div className="test-card-header">
                            <div>
                                <span className="test-card-label">
                                    REDUX SLICE
                                </span>

                                <h2>Authentication State</h2>
                            </div>
                        </div>

                        <div className="auth-status-row">

                            <span>Authentication</span>

                            <span className={
                                isAuthenticated
                                    ? "state-badge success"
                                    : "state-badge inactive"
                            }>
                                {isAuthenticated ? "Authenticated" : "Guest"}
                            </span>

                        </div>

                        <div className="test-info-list">

                            <div>
                                <span>Customer</span>
                                <strong>
                                    {customer?.fullName || "Not logged in"}
                                </strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>
                                    {customer?.email || "N/A"}
                                </strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong>{status}</strong>
                            </div>

                            <div>
                                <span>Loading</span>
                                <strong>{String(isLoading)}</strong>
                            </div>

                            <div>
                                <span>Token</span>
                                <strong>
                                    {accessToken ? "Available" : "Not available"}
                                </strong>
                            </div>

                        </div>

                        {error && (
                            <div className="test-error">
                                {typeof error === "string"
                                    ? error
                                    : error.message}
                            </div>
                        )}

                        <div className="test-actions">

                            <button
                                className="test-btn btn-danger"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                            <button
                                className="test-btn btn-outline"
                                onClick={handleClearError}
                            >
                                Clear Error
                            </button>

                        </div>

                    </section>


                    {/* CART */}

                    <section className="test-card cart-card">

                        <div className="test-card-header">
                            <div>
                                <span className="test-card-label">
                                    REDUX SLICE
                                </span>

                                <h2>Shopping Cart State</h2>
                            </div>
                        </div>

                        <div className="cart-summary">

                            <div>
                                <span>Total Items</span>
                                <h3>{totalItems}</h3>
                            </div>

                            <div>
                                <span>Subtotal</span>
                                <h3>
                                    ₹{totalAmount.toLocaleString("en-IN")}
                                </h3>
                            </div>

                        </div>

                        <div className="cart-actions">

                            <button
                                className="test-btn btn-primary"
                                onClick={handleAddProduct}
                            >
                                + Add Headphones
                            </button>

                            <button
                                className="test-btn btn-danger"
                                onClick={() => dispatch(clearCart())}
                            >
                                Clear Cart
                            </button>

                        </div>

                        <h3 className="cart-list-title">
                            Cart Products ({items.length})
                        </h3>

                        {items.length === 0 ? (

                            <div className="empty-cart">
                                Your cart is currently empty.
                            </div>

                        ) : (

                            <div className="cart-items">

                                {items.map((item) => (

                                    <div
                                        className="cart-item"
                                        key={item.productId}
                                    >

                                        <div className="cart-item-info">

                                            <h4>{item.name}</h4>

                                            <span>₹{item.price}</span>

                                            <small>
                                                Subtotal: ₹
                                                {item.price * item.quantity}
                                            </small>

                                        </div>

                                        <div className="cart-item-actions">

                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        decreaseQuantity(item.productId)
                                                    )
                                                }
                                            >
                                                -
                                            </button>

                                            <strong>{item.quantity}</strong>

                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        increaseQuantity(item.productId)
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                            <button
                                                className="remove-btn"
                                                onClick={() =>
                                                    handleRemoveProduct(item.productId)
                                                }
                                            >
                                                Remove
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        )}

                    </section>

                </div>


                {/* GLOBAL STATE */}

                <section className="test-card state-card">

                    <div className="test-card-header">

                        <div>
                            <span className="test-card-label">
                                DEBUGGING
                            </span>

                            <h2>Complete Global Redux State</h2>
                        </div>

                        <span className="state-live">
                            Live State
                        </span>

                    </div>

                    <pre className="state-json">
                        {JSON.stringify(
                            globalState,
                            (key, value) =>
                                key === "accessToken" && value
                                    ? "[REDACTED]"
                                    : value,
                            4
                        )}
                    </pre>

                </section>

            </div>

        </main>
    );
};

export default Test;
