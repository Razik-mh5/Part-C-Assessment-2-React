
import useCartStore from "../store/cartStore";
import "./Header.css";

function Header() {
    const count = useCartStore((state) =>
        state.items.reduce(
            (total, item) => total + item.quantity,
            0
        )
    );

    return (
        <header className="header">
            <div className="brand">
                <span className="brand-icon">S</span>
                <h2>StyleCart</h2>
            </div>

            <div className="header-cart">
                <span>🛒</span>
                <span>My Cart</span>
                <span className="cart-badge">{count}</span>
            </div>
        </header>
    );
}

export default Header;
