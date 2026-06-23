// import { useState } from "react";
// import API from "../api/axios.js";
// import {useNavigate } from "react-router-dom";


// export default function Signup(){
//     const [name,setName]=useState("");
//     const [email,setEmail]=useState("");
//     const [password,setPassword]=useState("");
//     const navigate=useNavigate();

//     const handleSignup=async()=>{
//         await API.post("http://localhost:8080/api/auth/signup",{
//             name,email,password});
//         alert("Signup Successful");
//         navigate("/login");
//     };

//     return(
//         <div>
//             <h2>Signup</h2>
//             <input placeholder="name" onChange={(e)=>setName(e.target.value)}/>
//             <input placeholder="email" onChange={(e)=> setEmail(e.target.value)}/>
//             <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
//             <button onClick={handleSignup}>Signup</button>
    
//         </div>
//     );
// }

import { useState } from "react";
import API from "../api/axios.js";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await API.post("http://localhost:8080/api/auth/signup", {
        name,
        email,
        password,
      });
      navigate("/login");
    } catch (err) {
      const message = err.response?.data?.message || "Signup failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSignup();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create an account</h2>
        <p className="auth-subtitle">Join and start posting</p>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-field">
          <label>Name</label>
          <input
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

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

        <button className="auth-button" onClick={handleSignup} disabled={loading}>
          {loading ? "Creating account..." : "Signup"}
        </button>

        <p className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
