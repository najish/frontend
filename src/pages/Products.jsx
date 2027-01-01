
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import products from "../data/products.json";
import "./Products.css";

const DEFAULT_IMAGE = "/images/product-placeholder.svg";

const Products = () => {
    const dispatch = useDispatch();
    const totalItems = useSelector((state) => state.cart.totalItems);

    const handleAddToCart = (product) => {
        dispatch(addToCart({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
        }));
    };

    const handleBuyNow = (product) => {
        console.log("Buy now:", product);

        // Navigate to checkout after implementing cart and checkout.
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <section className="products-container">
            <header className="products-header">
                <div><h1>Products</h1></div>
                <span className="cart-count" aria-live="polite">Cart: {totalItems}</span>
            </header>

            <div className="products-grid">
                {products.map((product) => (
                    <article className="product-card" key={product.id}>
                        <Link
                            className="product-card-link"
                            to={`/products/${product.id}`}
                            aria-label={`View ${product.name} details`}
                        >
                        <div className="product-image-container">
                            <img
                                src={product.image || DEFAULT_IMAGE}
                                alt={product.name}
                                className="product-image"
                                loading="lazy"
                                onError={(event) => {
                                    event.currentTarget.onerror = null;
                                    event.currentTarget.src = DEFAULT_IMAGE;
                                }}
                            />
                        </div>

                        <div className="product-details">
                            <h2>{product.name}</h2>

                            <p className="product-description">
                                {product.description}
                            </p>

                            <p className="product-price">
                                {formatPrice(product.price)}
                            </p>
                        </div>
                        </Link>

                        <div className="product-actions">
                                <button
                                    className="add-to-cart-btn"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </button>

                                <button
                                    className="buy-now-btn"
                                    onClick={() => handleBuyNow(product)}
                                >
                                    Buy Now
                                </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Products;
