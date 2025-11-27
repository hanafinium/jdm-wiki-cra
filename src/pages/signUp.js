import { useState } from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig.js";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const signUpFormSubmit = async (ev) => {
    //form submission
    ev.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("Signed up successfully.");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      alert("Failed to sign up: " + error.message);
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
        <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "var(--color-text-primary)" }}>Sign Up</h2>
        <form id="form" onSubmit={signUpFormSubmit}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Email</label>
            <input
              type="text"
              required
              value={email}
              placeholder="example@mail.com"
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
              Sign Up
            </button>
          </div>
          <div style={{ textAlign: "center", fontSize: "0.9rem" }}>
            <p>
              Already a user? <a href="/signin" style={{ fontWeight: "600" }}>Sign In</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
