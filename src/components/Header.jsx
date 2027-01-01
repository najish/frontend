import './Header.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const Header = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Access authentication state
    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    );

    const user = useSelector(
        (state) => state.auth.customer
    );
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);

    // Logout handler
    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <header className="header">

            <div className="header-left">

                <Link className="brand" to="/">
                    <img src="logo.svg" alt="Logo" />
                </Link>

                <nav className="primary-nav" aria-label="Main navigation">
                    <Link to="/products">Products</Link>
                    <Link to="/about">About</Link>
                    <Link to="/counter">Counter</Link>
                    <Link to="/test">Test</Link>
                </nav>

            </div>

            <form className="search" role="search">
                <input
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                />
                <button type="submit">Search</button>
            </form>

            <div className="account-links">

                <a className="cart-link" href="/cart" aria-label="Shopping cart">

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                    </svg>

                </a>

                {isAuthenticated ? (
                    <div
                        className={`account-menu ${accountMenuOpen ? 'is-open' : ''}`}
                        onMouseEnter={() => setAccountMenuOpen(true)}
                        onMouseLeave={() => setAccountMenuOpen(false)}
                        onFocus={() => setAccountMenuOpen(true)}
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') setAccountMenuOpen(false);
                        }}
                    >
                        <button
                            className="account-menu-trigger"
                            type="button"
                            aria-label={`Account menu for ${user?.fullName || user?.email || 'user'}`}
                            aria-haspopup="menu"
                            aria-expanded={accountMenuOpen}
                            onClick={() => setAccountMenuOpen(true)}
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21a8 8 0 0 1 16 0" />
                            </svg>
                            <span className="account-menu-name">{user?.fullName || user?.email || 'Account'}</span>
                            <svg className="account-menu-chevron" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="m3 6 5 5 5-5" />
                            </svg>
                        </button>

                        <div className="account-menu-panel" role="menu" aria-label="Account options">
                            <div className="account-menu-summary">
                                <strong>{user?.fullName || 'Your account'}</strong>
                                {user?.email && <span>{user.email}</span>}
                            </div>
                            <Link role="menuitem" to="/profile" onClick={() => setAccountMenuOpen(false)}>Profile</Link>
                            <Link role="menuitem" to="/settings" onClick={() => setAccountMenuOpen(false)}>Settings</Link>
                            <button
                                role="menuitem"
                                type="button"
                                onClick={() => {
                                    setAccountMenuOpen(false);
                                    handleLogout();
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                ) : (

                    <>
                        <Link to="/login">Login</Link>

                        <Link className="signup-link" to="/register">
                            Sign up
                        </Link>
                    </>

                )}

            </div>

        </header>
    );
};

export default Header;
