import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "" || email.trim() ==="") {
            setError("Name and email are required.");
            return;
        }

        setError("");
        navigate("/thankyou");
    }

    return (
        <div>
            <h1>Contact Me</h1>

            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <br />

                <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                />
                <br />
                <br />
              
               <label>Email:</label>
                <br />

                <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                />
                <br />
                <br />

                 <label>Message:</label>
                <br />

                <textarea
                  valu={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a short message"
                />

                <br />
                <br />

                {error && <p>{error}</p>}

                <button type="submit">Send Message</button>
            </form>
        </div>
    );
}