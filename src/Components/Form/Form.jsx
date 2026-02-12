import React, { useState } from "react";
import "./Form.css";

function SimpleForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    url: "",
    date: "",
    gender: "",
    role: "",
  });

  // state to store validation error Message : //

  const [errors, setErrors] = useState({});

  // Update specific field using name attribute

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [showPassword, setShowPassword] = useState(false);

  //  This function runs when form is submitted
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh

    let newError = {}; // object to store errors

    // name validation : //
    if (!formData.name) {
      newError.name = "Name is Required";
    }

    // email : //
    if (!formData.email) {
      newError.email = "Email is Required";
    }

    // Password : //
    if (!formData.password) {
      newError.password = "Password is Required";
    } else if (formData.password.length < 6) {
      newError.password = "Password must be at least 6 characters ";
    }

    // save all error to state //
    setErrors(newError);

    // Gender //
    if (!formData.gender) {
      newError.gender = "Please selected the gender ";
    }

    // Role //
    if (!formData.Role) {
      newError.Role = "Please selected your Role";
    }

    // Phone Number //
    if (!formData.Phone) {
      newError.Phone = "Please Enter a Number ";
    }

    // website //
    if (!formData.url) {
      newError.url = "Please Enter your Website";
    }

    // date //
    if (!formData.date) {
      newError.date = "Please Enter your Date of Birth";
    }

    // if no errors then form submit form //
    if (Object.keys(newError).length == 0) {
      console.log("Form is Submitted : ", formData);
      alert("form Submitted Successfully !");
    }

    console.log("User Form Submitted:", formData);

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      url: "",
      date: "",
      gender: "",
      role: "",
    });
  };

  return (
    <div className="form-wrapper">
      <div className="form-main">
        <h2>User Registration Form</h2>

        <form className="form" onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div className="form-section">
            <h3>Basic Information</h3>

            {/* Full Name */}
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
              {/* show error Message only if it there */}

              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.name && <p className="error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <div>
                <input
                  type={showPassword ? "text" : "password"} // Ternary Operator
                  placeholder="Enter password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />

                {errors.name && <p className="error">{errors.password}</p>}

                <button
                  type="button"
                  className="toggle-btn"
                  onClick={() => setShowPassword(!showPassword)} // !  NOT operator means opposite
                >
                  {/* condition ? "Yes" : "No"  is called Ternary Operator.*/}

                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Gender */}
            <div className="form-group">
              <label>Gender</label>

              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                  />
                  Male
                </label>

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                  />
                  Female
                </label>

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Other"
                    checked={formData.gender === "Other"}
                    onChange={handleChange}
                  />
                  Other
                </label>
              </div>
              {errors.gender && <p className="error">{errors.gender}</p>}
            </div>

            <div className="form-group">
              <label>Choice Your Role :</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="">-- Select Role --</option>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
                <option value="Manager">Manager</option>
              </select>
              {errors.name && <p className="error">{errors.Role}</p>}
            </div>
          </div>

          {/* Contact Details */}
          <div className="form-section">
            <h3>Contact Details</h3>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.name && <p className="error">{errors.phone}</p>}
            </div>

            {/* Website */}
            <div className="form-group">
              <label>Website URL</label>
              <input
                type="url"
                name="url"
                placeholder="Enter your website"
                value={formData.url}
                onChange={handleChange}
              />
            </div>
            {errors.name && <p className="error">{errors.url}</p>}
          </div>

          {/* Additional Details */}
          <div className="form-section">
            <h3>Additional Details</h3>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
          </div>
          {errors.name && <p className="error">{errors.date}</p>}
          <button type="submit" className="submit-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default SimpleForm;
