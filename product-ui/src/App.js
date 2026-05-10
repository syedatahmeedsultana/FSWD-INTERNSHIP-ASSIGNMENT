import React, { useState } from "react";

function App() {
  const productsData = [
    { id: 1, name: "Shoes", price: 1000, category: "Fashion", image: "https://via.placeholder.com/150" },
    { id: 2, name: "T-Shirt", price: 500, category: "Fashion", image: "https://via.placeholder.com/150" },
    { id: 3, name: "Mobile", price: 15000, category: "Electronics", image: "https://via.placeholder.com/150" },
    { id: 4, name: "Headphones", price: 2000, category: "Electronics", image: "https://via.placeholder.com/150" }
  ];

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Filter + Search
  const filteredProducts = productsData.filter((product) =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove from cart
  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  // Total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={darkMode ? styles.darkContainer : styles.container}>
      
      {/* Header */}
      <h1>🛍️ Product Store</h1>

      <button onClick={() => setDarkMode(!darkMode)} style={styles.toggle}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* Filters */}
      <div style={styles.filters}>
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Fashion")}>Fashion</button>
        <button onClick={() => setCategory("Electronics")}>Electronics</button>
      </div>

      {/* Layout */}
      <div style={styles.main}>
        
        {/* Products */}
        <div style={styles.grid}>
          {filteredProducts.map((product) => (
            <div key={product.id} style={styles.card}>
              <img src={product.image} alt="" style={styles.image} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)} style={styles.btn}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart */}
        <div style={styles.cart}>
          <h2>🛒 Cart</h2>

          {cart.length === 0 ? <p>No items</p> : null}

          {cart.map((item, index) => (
            <div key={index} style={styles.cartItem}>
              {item.name} - ₹{item.price}
              <button onClick={() => removeFromCart(index)}>❌</button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f5f5f5",
    color: "#000",
    minHeight: "100vh"
  },
  darkContainer: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#222",
    color: "#fff",
    minHeight: "100vh"
  },
  toggle: {
    marginBottom: "10px",
    padding: "8px",
    cursor: "pointer"
  },
  search: {
    padding: "10px",
    width: "200px",
    marginBottom: "10px"
  },
  filters: {
    marginBottom: "20px"
  },
  main: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
    flex: 2
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "10px",
    textAlign: "center",
    background: "white"
  },
  image: {
    width: "100%",
    borderRadius: "8px"
  },
  btn: {
    marginTop: "10px",
    padding: "8px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  cart: {
    flex: 1,
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "10px",
    background: "white"
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0"
  }
};

export default App;