import { useState } from "react";
import ProductList from "./components/ProductList";

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState("");

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>React Product Dashboard</h1>

      <button onClick={() => setShowProducts((v) => !v)}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      <div style={{ marginTop: 12 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <p>Hello, {name}</p>

      {showProducts && <ProductList />}
    </main>
  );
}

