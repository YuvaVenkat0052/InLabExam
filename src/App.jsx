import React, { useState } from "react";
import "./App.css";

const App = () => {
  // Sample product data
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$999",
      shortDesc: "High performance laptop.",
      image: "laptop.jpg",
      details: "This laptop has 16GB RAM, 512GB SSD, and Intel i7 processor."
    },
    {
      id: 2,
      name: "Headphones",
      price: "$199",
      shortDesc: "Noise-cancelling headphones.",
      image: "https://via.placeholder.com/300x200",
      details: "Experience immersive sound quality with 20 hours battery life."
    },
    {
      id: 3,
      name: "Smartwatch",
      price: "$249",
      shortDesc: "Fitness tracking smartwatch.",
      image: "https://via.placeholder.com/300x200",
      details: "Tracks steps, sleep, heart rate and connects to your smartphone."
    }
  ];

  // State for selected product and pop-up visibility
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <h1>KL University Online Store</h1>
      <div className="product-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => setSelectedProduct(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* Pop-up */}
      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.details}</p>
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <button onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
