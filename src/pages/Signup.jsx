import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "student", teacherId: "" });

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      alert(err.response.data.message || "Signup failed");
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={submitForm}>
        <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} /><br/>
        <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})} /><br/>
        <select onChange={(e)=>setForm({...form, role:e.target.value})}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select><br/>
        {form.role === "student" && (
          <input placeholder="Teacher ID" onChange={(e)=>setForm({...form,teacherId:e.target.value})} />
        )}
        <br/>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
