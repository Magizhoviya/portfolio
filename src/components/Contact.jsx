import React from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_y4qorbv",
      "template_go8hdif",
      e.target,
      "Hg5egQoXceKdJhgyW"
    )
    .then(() => alert("Message sent ✅"))
    .catch(() => alert("Failed ❌"));

    e.target.reset();
  };

  return (
    <form className="contact-card" onSubmit={sendEmail}>
  <h2 className="contact-title">
    ✉️ <span>Get In Touch</span>
  </h2>

  <div className="field">
    <label>Name</label>
    <input type="text" name="name" placeholder="Your name" required />
  </div>

  <div className="field">
    <label>Email</label>
    <input type="email" name="email" placeholder="your.email@example.com" required />
  </div>

  <div className="field">
    <label>Message</label>
    <textarea name="message" placeholder="Your message..." required />
  </div>

  <button type="submit" className="send-btn">
    ✈️ Send Message
  </button>
</form>
  );
};

export default Contact;
