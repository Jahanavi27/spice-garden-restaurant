import "./Reservation.css";
import { useState } from "react";
import { motion } from "framer-motion";

const Reservation = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    request: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone =
        "Enter a valid 10-digit phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.time) {
      newErrors.time = "Time is required";
    }

    if (!formData.guests) {
      newErrors.guests = "Guests count is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors =
      validateForm();

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess(true);

    console.log(formData);

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: "",
      request: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section
      id="reservation"
      className="reservation section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Reserve Your Table
          </span>

          <h2 className="section-title">
            Book An Unforgettable Dining Experience
          </h2>

          <p className="section-description">
            Reserve your table in advance and
            enjoy a premium dining experience
            with family and friends.
          </p>
        </div>

        <motion.div
          className="reservation-wrapper"
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form
            onSubmit={handleSubmit}
            className="reservation-form"
          >
            <div className="form-grid">

              <div className="form-group">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && (
                  <span className="error">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <span className="error">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <span className="error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
                {errors.date && (
                  <span className="error">
                    {errors.date}
                  </span>
                )}
              </div>

              <div className="form-group">
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />
                {errors.time && (
                  <span className="error">
                    {errors.time}
                  </span>
                )}
              </div>

              <div className="form-group">
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  <option value="">
                    Number Of Guests
                  </option>

                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="7+">
                    7+ Guests
                  </option>
                </select>

                {errors.guests && (
                  <span className="error">
                    {errors.guests}
                  </span>
                )}
              </div>

            </div>

            <div className="form-group">
              <textarea
                rows="5"
                name="request"
                placeholder="Special Request"
                value={formData.request}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="reservation-btn"
            >
              Reserve Table
            </button>

            {success && (
              <div className="success-message">
                Reservation Request Submitted
                Successfully!
              </div>
            )}
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Reservation;