import { useState, useContext } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../MyContext";
import server from "../environment";

export default function Login() {
  const { user, setUser } = useContext(MyContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${server}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // IMPORTANT (session)
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      // console.log(data);
      if (res.ok) {
        alert("Login successful");
        setUser(data.user);
        
        navigate("/");
        
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.log("Fail to login : " ,  err);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <span className="heading">SigmaGPT</span>
        <h3>Sign In</h3>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <p className="signup-text">
          New user? <span onClick={() => navigate("/signup")}>Create account</span>
        </p>

        <div className="divider">or</div>

        <button className="google-btn">Continue with Google</button>
      </div>
    </div>
  );
}
