import { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "", address: "" });
  const navigate = useNavigate();

  const register = async () => {
    try {
      await API.post("/auth/register", data);
      alert("Registered");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setData({...data, name: e.target.value})} />
      <br />
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})} />
      <br />
      <input type="password" placeholder="Password" onChange={e => setData({...data, password: e.target.value})} />
      <br />
      <textarea placeholder="Address" onChange={e => setData({...data, address: e.target.value})} />
      <br />
      <button onClick={register}>Register</button>
    </div>
  );
}