
import React, { useState } from 'react';
import './contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    details: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          fullName: '',
          email: '',
          details: ''
        });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      alert('Server error. Make sure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <div className="contact-container">
        <div className="contact-card">

          <h2>Contact & Reservation Support</h2>

          <p className="contact-subtitle">
            Fill out the form below for any inquiries or vehicle bookings.
          </p>

          {isSubmitted && (
              <div className="success-badge">
                ✓ Message sent successfully! We will get back to you shortly.
              </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="input-group">
              <span className="input-icon">👤</span>
              <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
              />
            </div>

            <div className="input-group">
              <span className="input-icon">✉️</span>
              <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
              />
            </div>

            <div className="input-group">
              <span className="input-icon textarea-icon">💬</span>
              <textarea
                  name="details"
                  placeholder="Your booking dates or inquiry details..."
                  rows="5"
                  value={formData.details}
                  onChange={handleChange}
                  required
              />
            </div>

            <button
                type="submit"
                className="submit-btn"
                disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Submit Message'}
            </button>

          </form>

          <div className="contact-footer">
            <p>
              Need urgent help? Reach us directly via email at{' '}
              <a href="mailto:support@rentacar.com">
                support@rentacar.com
              </a>
            </p>
          </div>

        </div>
      </div>
  );
}

export default Contact;
