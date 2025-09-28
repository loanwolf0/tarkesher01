import { useState } from "react";
import { Link } from 'react-router-dom';
import "./ContactFormStyles.css";
import { companyInfo } from '../utils/common.utilt';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error on typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email address.";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      console.log("Form data submitted:", formData);
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <div className="form-container">
      <div className="form-content">
        <h1 className="hero-title">Get in Touch with {companyInfo.full_name}</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>
          <div className="form-group">
            <input
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
          <div className="form-group">
            <input
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
            {errors.subject && <p className="error">{errors.subject}</p>}
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && <p className="error">{errors.message}</p>}
          </div>
          <button type="button" onClick={handleSubmit}>Send Message</button>
        </form>
        <div className="back-button">
          <Link to="/">
            <button>Back to Home</button>
          </Link>
        </div>
      </div>
      <footer className="contact-footer">
        <p className="footer-text">{companyInfo.full_name}</p>
        <p className="footer-text">Address: {companyInfo.address}</p>
        <p className="footer-text">Phone: {companyInfo.phone} | Email: {companyInfo.email}</p>
        <p className="footer-text">Website: {companyInfo.website}</p>
        <img
          src="https://via.placeholder.com/100?text=Company+Logo"
          alt="Company logo"
          className="footer-logo"
        />
      </footer>
    </div>
  );
}

export default ContactForm;
