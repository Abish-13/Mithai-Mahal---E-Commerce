import { useState, useEffect } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [data, setData] = useState({ name: "", price: "", image: "", description: "" });
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.isAdmin) {
      alert("Access denied");
      navigate("/");
    }
  }, [user, navigate]);

  const addSweet = async () => {
    try {
      await API.post("/sweets", data);
      alert("Sweet Added");
      setData({ name: "", price: "", image: "", description: "" });
    } catch (err) {
      alert("Failed to add sweet");
    }
  };

  const seedSweets = async () => {
    try {
      await API.get("/sweets/seed");
      alert("Sweets seeded");
    } catch (err) {
      alert("Failed to seed");
    }
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <button onClick={seedSweets}>Seed Sweets</button>
      <br /><br />
      <input placeholder="Name" value={data.name} onChange={e => setData({...data, name: e.target.value})}/>
      <br />
      <input placeholder="Price" value={data.price} onChange={e => setData({...data, price: e.target.value})}/>
      <br />
      <input placeholder="Image URL" value={data.image} onChange={e => setData({...data, image: e.target.value})}/>
      <br />
      <input placeholder="Description" value={data.description} onChange={e => setData({...data, description: e.target.value})}/>
      <br />
      <button onClick={addSweet}>Add Sweet</button>
    </div>
  );
}
