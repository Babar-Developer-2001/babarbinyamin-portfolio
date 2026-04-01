import React, { useState } from "react";
import "./Contact.css";

import {
  FaEnvelope,
  FaWhatsapp,
  FaFacebook,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [showAlert, setShowAlert] = useState(false); // ✅ State for alert

  function formValidation() {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(form.email))
      newErrors.email = "Please enter a valid email";

    let passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!form.password.trim()) newErrors.password = "Password is required";
    else if (!passwordRegex.test(form.password))
      newErrors.password =
        "Password must be 8+ chars with uppercase, lowercase, number & special char.";

    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleOnSubmit(e) {
    e.preventDefault();

    if (formValidation()) {
      setShowAlert(true); // ✅ Show alert

      setForm({
        name: "",
        email: "",
        password: "",
        message: "",
      });
      setErrors({});

      // Automatically hide alert after 3 seconds
      setTimeout(() => setShowAlert(false), 5000);
    }
  }

  function handleOnChange(e) {
    setForm({ ...form, [e.target.id]: e.target.value });
  }

  return (
    <>
      <div className="container-fluid mt-4 py-5 bg-light mb-5">
        <div className="container py-4">
          <div className="row text-center">
            <h2 className="contactHeading fw-bold display-5 display-md-6">Contact Us</h2>
            <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
              We’re here to help you with your project. Let’s connect and
              discuss how we can work together.
            </p>
          </div>

          {/* ✅ Alert */}
          {showAlert && (
            <div className="d-flex justify-content-center mt-3">
              <div
                className="alert alert-success alert-dismissible fade show w-50 text-center"
                role="alert"
              >
                <strong>Success!</strong> Your form has been submitted.
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowAlert(false)}
                  aria-label="Close"
                ></button>
              </div>
            </div>
          )}

          <div className="row d-flex align-items-center justify-content-center mt-5">
            <div className="col-lg-6 col-12">
              <h2 className="pb-1 fs-2 fs-sm-3 fw-bold display-5 display-md-6">Let’s Start A Conversation</h2>
              <p className="pb-3 text-muted fs-5">
                Share your vision with us. Drop us a message. We’ll get back to
                you soon.
              </p>

              <div className="lh-lg mb-3 ">
                <div>
                  <FaEnvelope /> babarbinyamin2001@gmail.com
                </div>
                <div>
                  <FaWhatsapp /> +923097313526
                </div>
                <div>
                  <FaFacebook /> facebook.com/babarbinyamin
                </div>
                <div>
                  <FaLinkedin /> linkedin.com/in/babarbinyamin
                </div>
                <div>
                  <FaGithub /> github.com/Babar-Developer-2001
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="col-lg-6 col-12">
              <form
                className="p-5 border shadow-lg rounded-4"
                onSubmit={handleOnSubmit}
              >
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fs-5">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={form.name}
                    onChange={handleOnChange}
                    placeholder="Enter Your Name"
                  />
                  {errors.name && (
                    <small className="text-danger">{errors.name}</small>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fs-5">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={form.email}
                    onChange={handleOnChange}
                    placeholder="Enter Your Email"
                  />
                  {errors.email && (
                    <small className="text-danger">{errors.email}</small>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fs-5">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={form.password}
                    onChange={handleOnChange}
                    placeholder="Enter Your Password"
                  />
                  {errors.password && (
                    <small className="text-danger">{errors.password}</small>
                  )}
                </div>

                {/* Message */}
                <div className="mb-3">
                  <label className="form-label fs-5">Message</label>
                  <textarea
                    className="form-control"
                    id="message"
                    rows="3"
                    value={form.message}
                    onChange={handleOnChange}
                    placeholder="Enter Your Message"
                  />
                  {errors.message && (
                    <small className="text-danger">{errors.message}</small>
                  )}
                </div>

                <button
                  className="btn contactBtn rounded-pill w-100 btn-sm fs-5"
                  type="submit"
                >
                  Submit Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
