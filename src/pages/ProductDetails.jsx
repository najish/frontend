import { useState } from "react";
import { useParams } from "react-router";
import products from "../data/products.json";
import "./ProductDetails.css";

const DEFAULT_IMAGE = "/images/product-placeholder.svg";

const ProductDetails = () => {
    const { productId } = useParams();

    const product = products.find(
        (item) => String(item.id) === productId
    );

    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="product-not-found">
                <h1>Product Not Found</h1>
                <p>The product you are looking for does not exist.</p>
            </div>
        );
    }

    const increaseQuantity = () => {
        setQuantity((previous) => previous + 1);
    };

    const decreaseQuantity = () => {
        setQuantity((previous) => Math.max(1, previous - 1));
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);
    };

    const handleAddToCart = () => {
        console.log("Add to cart:", {
            productId: product.id,
            quantity,
        });
    };

    const handleBuyNow = () => {
        console.log("Buy now:", {
            productId: product.id,
            quantity,
        });
    };

    return (
        <section className="product-details-container">

            {/* Product Image */}
            <div className="product-details-image">
                <img
                    src={product.image || product.images?.[0] || DEFAULT_IMAGE}
                    alt={product.name}
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = DEFAULT_IMAGE;
                    }}
                />
            </div>

            {/* Product Information */}
            <div className="product-details-info">

                <h1>{product.name}</h1>

                <p className="product-details-description">
                    {product.description}
                </p>

                <h2 className="product-details-price">
                    {formatPrice(product.price)}
                </h2>

                {/* Quantity Selector */}
                <div className="quantity-section">
                    <label>Quantity</label>

                    <div className="quantity-selector">
                        <button
                            type="button"
                            onClick={decreaseQuantity}
                            disabled={quantity === 1}
                            aria-label="Decrease quantity"
                        >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            type="button"
                            onClick={increaseQuantity}
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>
                </div>

                {/* Total Price */}
                <div className="product-total">
                    <span>Total Price:</span>
                    <strong>
                        {formatPrice(product.price * quantity)}
                    </strong>
                </div>

                {/* Actions */}
                <div className="product-details-actions">
                    <button
                        className="details-add-cart"
                        onClick={handleAddToCart}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="details-buy-now"
                        onClick={handleBuyNow}
                    >
                        Buy Now
                    </button>
                </div>

            </div>
        </section>
    );
};

export default ProductDetails;