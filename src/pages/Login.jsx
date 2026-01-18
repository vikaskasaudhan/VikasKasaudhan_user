import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css"
export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Login failed ❌");
                return;
            }

            // ✅ store token
            localStorage.setItem("token", data.token);

            alert(data.message || "Login Success ✅");

            // ✅ redirect after login
            navigate("/dashboard");
        } catch (error) {
            alert("Server error ❌");
            console.log(error);
        }
    };

    return (
        <div className="container">
            <form className="form" onSubmit={handleLogin}>
                <h2>Login To Your Account</h2>

                <input className="email"
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input className="pass"
                    type="password"
                    placeholder="Enter Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button className= "btn" type="submit">Login</button>

                <p>
                    Not a member? <Link className="link" to="/signup">Signup</Link>
                </p>
            </form>
        </div>
    );
}
