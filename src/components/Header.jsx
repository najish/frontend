import './Header.css';
import { Link, useNavigate } from 'react-router';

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

                    <>
                        <span className="account-user" aria-label={`Signed in as ${user?.fullName || user?.email || 'User'}`}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21a8 8 0 0 1 16 0" />
                            </svg>
                            <span>{user?.fullName || user?.email || 'Account'}</span>
                        </span>

                        <button
                            type="button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>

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
