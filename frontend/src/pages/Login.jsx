import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Unable to login"); }
  }
  return <div className="login-wrap"><form className="login-card" onSubmit={submit}>
    <h1>CarePoint HMS</h1><p>Administrator login</p>
    {error && <div className="error">{error}</div>}
    <label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
    <label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
    <button type="submit">Login</button>
  </form></div>;
}
