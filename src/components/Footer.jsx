import './Footer.css'
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-section footer-contact">
                <h2>Contact us</h2>
                <a href="mailto:hello@example.com">hello@example.com</a>
                <a href="tel:+10000000000">+1 (000) 000-0000</a>
            </div>

            <a className="footer-brand" href="/" aria-label="Brand home">
                Brand
            </a>

            <div className="footer-section footer-social">
                <h2>Follow us</h2>
                <a href="https://instagram.com">Instagram</a>
                <a href="https://facebook.com">Facebook</a>
                <a href="https://x.com">X</a>
            </div>

            <p className="footer-copyright">© {new Date().getFullYear()} Brand. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
