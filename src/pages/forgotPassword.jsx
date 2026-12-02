import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig.js";

function ForgotPassowrd() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const forgotPasswordFormSubmit = async (ev) => {
        //form submission
        ev.preventDefault();
        try {
            await sendPasswordResetEmail(auth, email);
            alert("Password reset email sent!");
            setEmail("");
            navigate("/");
        } catch (error) {
            console.error(error);
            alert("Failed to send password reset email: " + error.message);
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
                <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "var(--color-text-primary)" }}>Forgot Password</h2>
                <form id="form" onSubmit={forgotPasswordFormSubmit}>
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
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: "100%", padding: "0.75rem", fontSize: "1rem" }}
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ForgotPassowrd;