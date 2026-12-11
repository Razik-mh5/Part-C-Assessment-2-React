
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import "./App.css";

// API function
async function fetchProducts() {
  const response = await fetch(
    "https://dummyjson.com/products?limit=12"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  return data.products;
}

function App() {
  const [search, setSearch] = useState("");

  // TanStack Query
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  // Search filtering
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h2>ProductHub</h2>
        <span>Q12 - TanStack Query</span>
      </header>

      <main className="main-content">
        <section className="hero">
          <h1>Explore Products</h1>
          <p>Products fetched from a live API using TanStack Query.</p>
        </section>

        <section className="products-section">
          <div className="toolbar">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => refetch()} disabled={isFetching}>
              {isFetching ? "Refreshing..." : "Refresh Products"}
            </button>
          </div>

          {isLoading && (
            <p className="status-message">Loading products...</p>
          )}

          {isError && (
            <p className="error-message">
              Error: {error.message}
            </p>
          )}

          {!isLoading && !isError && (
            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <img src={product.thumbnail} alt={product.title} />

                    <div className="product-info">
                      <span>{product.category}</span>
                      <h3>{product.title}</h3>
                      <p>{product.description}</p>
                      <strong>${product.price}</strong>
                    </div>
                  </article>
                ))
              ) : (
                <p className="status-message">No products found.</p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
