import { useState, useContext } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../MyContext";
import server from "../environment";

export default function Signup() {
  const {
    user,
    setUser,
  } = useContext(MyContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${server}/api/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // session important
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      // console.log(data);
      if (res.ok) {
        alert("Signup successful");
        setUser(data.user);
        navigate("/");
      } else {
        alert(data.message || "Signup failed");
      }
      
    } catch (err) {
      console.log("Signup error:", err);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Sign Up</button>
        </form>

        <p className="login-link">
          Already have an account? <span>Log in</span>
        </p>
      </div>
    </div>
  );
}
