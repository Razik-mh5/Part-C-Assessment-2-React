
import useCartStore from "../store/cartStore";
import "./CartDrawer.css";

function CartDrawer() {
    const items = useCartStore((state) => state.items);
    const increaseQuantity = useCartStore(
        (state) => state.increaseQuantity
    );
    const decreaseQuantity = useCartStore(
        (state) => state.decreaseQuantity
    );

    const totalQuantity = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-drawer">
            <div className="cart-heading">
                <div>
                    <h2>Shopping Cart 🛒</h2>
                    <p>{totalQuantity} items in your cart</p>
                </div>
            </div>

            {items.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-icon">🛍️</div>
                    <h3>Your cart is empty</h3>
                    <p>Add products to get started!</p>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {items.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <div className="cart-product-image">
                                    <img src={item.image} alt={item.name} />
                                </div>

                                <div className="cart-product-info">
                                    <h3>{item.name}</h3>
                                    <p>₹{item.price.toLocaleString("en-IN")}</p>
                                </div>

                                <div className="quantity-control">
                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                    >
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                    >
                                        +
                                    </button>
                                </div>

                                <strong className="item-total">
                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                </strong>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <div>
                            <span>Total Quantity</span>
                            <strong>{totalQuantity}</strong>
                        </div>

                        <div className="grand-total">
                            <span>Total Amount</span>
                            <strong>
                                ₹{totalPrice.toLocaleString("en-IN")}
                            </strong>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}

export default CartDrawer;
