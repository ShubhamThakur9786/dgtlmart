import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Login Successful!");
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  const navigate = useNavigate();
  return (
    <div className="loginbody" >
      <div className="login" >
      <label className="email"  >Email</label>
        <input type="text" placeholder="enter email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="password" >Password</label>
        <input type="password" placeholder="enter password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className='btns'>
            <button className="btn" onClick={handleLogin} >Login</button>
            <button className="btn" onClick={() => navigate("/register")} >Register</button>
        </div>

      </div>
    </div>
  )
};

export default Login;
