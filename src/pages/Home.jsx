import { useEffect, useState } from "react";
import { API } from "../api";

export default function Home() {
  const [sweets, setSweets] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});

  useEffect(() => {
    API.get("/sweets").then(res => setSweets(res.data));
  }, []);

  const addToCart = (sweet) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(sweet);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart! 🍬");
  };

  return (
    <div>
      <h2>Welcome to Sweet Shop 🍭</h2>
      {user.name && <p className="welcome-message">Hello {user.name}! Browse our delicious sweets below.</p>}
      {sweets.map(s => (
        <div key={s._id} className="sweet-card">
          <img src={s.image} alt={s.name} />
          <div>
            <h3>{s.name}</h3>
            <p>₹{s.price}</p>
            <p>{s.description}</p>
            <button onClick={() => addToCart(s)}>Add to Cart 🛒</button>
          </div>
        </div>
      ))}
    </div>
  );
}
