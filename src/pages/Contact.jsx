import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      message.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setSubmitted(true);
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Contact Us</h1>

        <p>Send us your message using the form below.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setSubmitted(false);
            }}
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
          />

          <textarea
            placeholder="Enter your message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setSubmitted(false);
            }}
          />

          <button type="submit">Submit</button>
        </form>

        {submitted && (
          <div className="success">
            <h3>Thank you, {name}!</h3>
            <p>Your message has been submitted successfully.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contact;