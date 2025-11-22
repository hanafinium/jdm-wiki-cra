import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ForgotPassowrd() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const forgotPasswordFormSubmit = async (ev) => {
    //form submission
    ev.preventDefault();
    try {
        const response = await fetch("/api/users/forgot-password", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
        }),
        });
        if (!response.ok) {
        console.log("Unable to signin.");
        return;
        }
        setEmail("");
        navigate("/");
    } catch (error) {
        console.error(error);
    }
    };
return(
    <form id="form" onSubmit={forgotPasswordFormSubmit}>
    <div id="form-elem">
        <label for="email">Email</label>
        <input
        type="text"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        ></input>
    </div>
    <div>
        <button
        id="btn"
        type="submit"
        >
        Send
        </button>
    </div>
    </form>
)
}

export default ForgotPassowrd;