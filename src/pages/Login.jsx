import { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Logged in successfully! 🎉");
      navigate("/");
    } catch (err) {
      alert("Login failed. Please check credentials.");
    }
  };

  const seedAdmin = async () => {
    try {
      await API.get("/auth/seed-admin");
      alert("Admin seeded! Email: admin@sweetshop.com, Password: admin123");
    } catch (err) {
      alert("Admin already exists or error.");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})} />
      <br />
      <input type="password" placeholder="Password" onChange={e => setData({...data, password: e.target.value})} />
      <br />
      <button onClick={login}>Login</button>
      <br />
      <button onClick={seedAdmin} style={{background: 'orange'}}>Seed Admin</button>
    </div>
  );
}