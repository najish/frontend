import './Header.css'

const Header = () => {
    return (
        <header className="header">
            <div className="header-left">
                <a className="brand" href="/">Brand</a>
                <nav className="primary-nav" aria-label="Main navigation">
                    <a href="/products">Products</a>
                    <a href="/about">About</a>
                </nav>
            </div>

            <form className="search" role="search">
                <input type="search" placeholder="Search..." aria-label="Search" />
                <button type="submit">Search</button>
            </form>

            <div className="account-links">
                <a className="cart-link" href="/cart" aria-label="Shopping cart" title="Shopping cart">
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                    </svg>
                </a>
                <a href="/login">Login</a>
                <a className="signup-link" href="/register">Sign up</a>
            </div>
        </header>
    );
};

export default Header;
