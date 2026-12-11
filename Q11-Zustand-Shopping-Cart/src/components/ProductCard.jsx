
import useCartStore from "../store/cartStore";
import "./ProductCard.css";

function ProductCard({ product }) {
    const addToCart = useCartStore((state) => state.addToCart);
    const increaseQuantity = useCartStore(
        (state) => state.increaseQuantity
    );
    const decreaseQuantity = useCartStore(
        (state) => state.decreaseQuantity
    );

    const quantity = useCartStore((state) => {
        const item = state.items.find(
            (item) => item.id === product.id
        );

        return item ? item.quantity : 0;
    });

    return (
        <article className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="product-content">
                <span className="product-category">
                    {product.category}
                </span>

                <h3 className="product-name">{product.name}</h3>

                <p className="product-description">
                    {product.description}
                </p>

                <div className="product-bottom">
                    <div className="product-price">
                        <span>Price</span>
                        <h3>₹{product.price.toLocaleString("en-IN")}</h3>
                    </div>

                    {quantity === 0 ? (
                        <button
                            className="add-cart-btn"
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                    ) : (
                        <div className="product-quantity">
                            <button
                                onClick={() => decreaseQuantity(product.id)}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>

                            <span>{quantity}</span>

                            <button
                                onClick={() => increaseQuantity(product.id)}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
