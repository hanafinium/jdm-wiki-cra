import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig.js";

function SignIn() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const signInFormSubmit = async (ev) => {
        //form submission
        ev.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setEmail("");
            setPassword("");
            navigate("/");
        } catch (error) {
            console.error(error);
            alert("Failed to sign in: " + error.message);
        }
    };
    return (
        <div className="container" style={{ marginTop: "4rem", maxWidth: "500px" }}>
            <div style={{
                backgroundColor: "var(--color-surface)",
                padding: "2rem",
                borderRadius: "8px",
                border: "1px solid var(--color-border)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
            }}>
                <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "var(--color-text-primary)" }}>Sign In</h2>
                <form id="form" onSubmit={signInFormSubmit}>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Email</label>
                        <input
                            type="text"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                border: "1px solid var(--color-border)",
                                borderRadius: "4px",
                                fontSize: "1rem",
                                outline: "none",
                                boxSizing: "border-box"
                            }}
                            onFocus={(e) => e.target.style.borderColor = "var(--color-accent)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--color-border)"}
                        ></input>
                    </div>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="password" style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                border: "1px solid var(--color-border)",
                                borderRadius: "4px",
                                fontSize: "1rem",
                                outline: "none",
                                boxSizing: "border-box"
                            }}
                            onFocus={(e) => e.target.style.borderColor = "var(--color-accent)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--color-border)"}
                        ></input>
                    </div>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: "100%", padding: "0.75rem", fontSize: "1rem" }}
                        >
                            Sign In
                        </button>
                    </div>
                    <div style={{ textAlign: "center", fontSize: "0.9rem" }}>
                        <p style={{ marginBottom: "0.5rem" }}>
                            <a href="/forgot-password" style={{ color: "var(--color-text-secondary)" }}>Forgot Password?</a>
                        </p>
                        <p>
                            Not a user? <a href="/signup" style={{ fontWeight: "600" }}>Create Account</a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignIn;