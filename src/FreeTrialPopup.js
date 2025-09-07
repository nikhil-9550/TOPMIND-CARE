import React, { useState } from "react";
import "./FreeTrialPopup.css";

function FreeTrialPopup() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    class: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for signing up for a free trial!");
    setShow(false);
    setForm({
      name: "",
      email: "",
      phone: "",
      class: "",
      message: "",
    });
  };

  return (
    <>
      <button className="popup-trigger" onClick={() => setShow(true)}>
        Start Free Trial
      </button>
      {show && (
        <div className="modal-overlay" onClick={() => setShow(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="close-btn" onClick={() => setShow(false)}>
              &times;
            </span>
            <h2>Start Your Free Trial</h2>
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="phone">Phone Number:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
              <label htmlFor="class">Class:</label>
              <input
                type="text"
                id="class"
                name="class"
                value={form.class}
                onChange={handleChange}
                required
              />
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
              />
              <button type="submit" className="modal-submit-btn">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
export default FreeTrialPopup