import { useState, useEffect } from "react";
import { API } from "../api";

export default function Profile() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});
  const [address, setAddress] = useState(user.address || "");

  const updateAddress = async () => {
    try {
      await API.put("/auth/update", { address });
      const updatedUser = { ...user, address };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      alert("Address updated");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Address" />
      <br />
      <button onClick={updateAddress}>Update Address</button>
    </div>
  );
}