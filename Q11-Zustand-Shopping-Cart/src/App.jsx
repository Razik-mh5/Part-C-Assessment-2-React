
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Premium sound with comfortable design.",
    price: 2000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    description: "Track your activity and daily fitness.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    description: "Lightweight shoes for everyday comfort.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 4,
    name: "Backpack",
    category: "Lifestyle",
    description: "Stylish backpack for work and travel.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  }
];

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero">
          <span className="hero-tag">NEW COLLECTION</span>
          <h1>Find Your Perfect Product.</h1>
          <p>Simple shopping. Smart cart. Better experience.</p>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <h2>Featured Products</h2>
              <p>Discover our latest collection</p>
            </div>
            <span>{products.length} Products</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>

        <CartDrawer />
      </main>

      <footer className="footer">
        Built with React + Zustand
      </footer>
    </div>
  );
}

export default App;
