import { useState, useEffect } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item._id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkout = async () => {
    if (!user.id) {
      alert("Please login first");
      navigate("/login");
      return;
    }
    try {
      const items = cart.map(item => ({ sweet: item._id, quantity: 1 }));
      await API.post("/orders", { items, total, address: user.address });
      localStorage.removeItem("cart");
      setCart([]);
      alert("Order placed!");
      navigate("/orders");
    } catch (err) {
      alert("Checkout failed");
    }
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item._id} className="sweet-card">
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        </div>
      ))}
      <h3 className="total-price">Total: ₹{total}</h3>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}