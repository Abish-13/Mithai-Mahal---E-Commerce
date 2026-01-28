import { useState, useEffect } from "react";
import { API } from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders").then(res => setOrders(res.data));
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map(order => (
        <div key={order._id} className="order-card">
          <p><strong>Total:</strong> ₹{order.total}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Address:</strong> {order.address}</p>
          <p><strong>Items:</strong></p>
          <ul>
            {order.items.map(item => (
              <li key={item._id}>{item.sweet.name} x{item.quantity}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}