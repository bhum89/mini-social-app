// import { useState } from "react";
// import API from "../api/axios.js";
// import { useNavigate } from "react-router-dom";

// export default function Login(){
//     const [email,setEmail]=useState("");
//     const [password,setPassword]=useState("");
//     const navigate=useNavigate();

//     const handleLogin=async()=>{
//         const res=await API.post("http://localhost:8080/api/auth/login",{email,password});

//         localStorage.setItem("user",email);
//         navigate("/feed");
//     };

//     return (
//         <div>
//             <h2>Login</h2>
//             <input placeholder="email" onChange={(e)=>setEmail(e.target.value)}/>
//             <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
//             <button onClick={handleLogin}>Login</button>
//         </div>
//     )
// }
import { useState } from "react";
import API from "../api/axios.js";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", email);
      navigate("/feed");
    } catch (err) {
      const message = err.response?.data?.message || "Login failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Log in to continue</p>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-field">
          <label>Email</label>
          <input
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="auth-field">
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button className="auth-button" onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="auth-footer">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}
