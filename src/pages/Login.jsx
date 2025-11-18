import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const submitLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      alert(err.response.data.message || "Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submitLogin}>
        <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} /><br/>
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})} /><br/>
        <button type="submit">Login</button>
      </form>

      <p>Don't have an account? <a href="/signup">Signup</a></p>
    </div>
  );
}
