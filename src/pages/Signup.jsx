import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./signup.css"
export default function Signup() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5000/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Signup failed ❌");
                return;
            }

            alert(data.message || "Signup successful ✅");

            // ✅ after signup go login page
            navigate("/login");
        } catch (error) {
            alert("Server error ❌");
            console.log(error);
        }
    };

    return (
        <div className="container">
            <form className="form" onSubmit={handleSignup}>
                <h2>Create Account</h2>

                <input className="name"
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input className="email"
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input className="pass"
                    type="password"
                    placeholder="Create Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button className="btn" type="submit">Signup</button>

                <p>
                    Already a member? <Link className="link" to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
}
