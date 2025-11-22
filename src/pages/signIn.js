import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignIn() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const signInFormSubmit = async (ev) => {
    //form submission
    ev.preventDefault();
    try {
        const response = await fetch("/api/users/signin", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password,
        }),
        });
        if (!response.ok) {
        console.log("Unable to signin.");
        return;
        }
        setEmail("");
        setPassword("");
        navigate("/");
    } catch (error) {
        console.error(error);
    }
    };
return(
    <form id="form" onSubmit={signInFormSubmit}>
    <div id="form-elem">
        <label for="email">Email</label>
        <input
        type="text"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        ></input>
    </div>
    <div id="form-elem">
        <label for="password">Password</label>
        <input
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        ></input>
    </div>
    <div>
        <button
        id="btn"
        type="submit"
        >
        Sign In
        </button>
    </div>
    <p>
        <a href="/forgot-password">Forgot Password?</a>
    </p>
    <p>
        Not a user?
        <a href="/signup"><u>Create Account</u></a>
    </p>
    </form>
)
}

export default SignIn;