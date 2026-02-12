import React from "react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import "./ReactForm.css";

function ReactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }, // isSumitting boolean flag that checks if the form is in submitting state.
  } = useForm();

  const [success, setSuccess] = useState(false);

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 500)); // line is just creating a small delay (like fake loading).
    console.log("Submitting the form", data);

    setSuccess(true); // show success message
    reset();

    setTimeout(() => {
      setSuccess(false); // hide the message
    }, 3000);
  }

  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <form className="Reacttform-con" onSubmit={handleSubmit(onSubmit)}>
        <div className="Reactform-main">
          <div>
            <h2 className="form-heading">Registration Form</h2>
          </div>
          <div>
            <label>First Name :</label>
            <input
              {...register("FirstName", {
                required: "First Name is required",
                pattern: {
                  value: /^[A-Za-z]+$/i,
                  message: "First Name is not as per the Rules ",
                },
              })}
            />
            {errors.FirstName && (
              <p className="error-msg">{errors.FirstName.message}</p>
            )}
          </div>
          <br></br>

          <div>
            <label>Last Name :</label>
            <input
              {...register("lastName", {
                required: "last Name is required",
                pattern: {
                  value: /^[A-Za-z]+$/i,
                  message: "Last Name is not as per the Rules ",
                },
              })}
            />
            {errors.lastName && (
              <p className="error-msg">{errors.lastName.message}</p>
            )}
          </div>
          <br></br>

          <div>
            <label>Email :</label>
            <input
              {...register("Email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email is invalid ",
                },
              })}
            />
            {errors.Email && (
              <p className="error-msg">{errors.Email.message}</p>
            )}
          </div>
          <br></br>

          <div>
            <label>Phone:</label>
            <input
              type="number"
              {...register("Phone", {
                required: "Phone is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "phone number must be exaclty 10 digits ",
                },
              })}
            />
            {errors.Phone && (
              <p className="error-msg">{errors.Phone.message}</p>
            )}
          </div>

          <br></br>

          <div className="password-field">
            <label>Password :</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                {...register("Password", {
                  required: "Password is required",
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                    message:
                      "Password must be 8+ characters, include uppercase, lowercase and number",
                  },
                })}
              />

              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            {errors.Password && (
              <p className="error-msg">{errors.Password.message}</p>
            )}
          </div>

          <br></br>

          <div>
            <label>Gender:</label>
            <input
              type="radio"
              value="male"
              {...register("Gender", {
                required: "please select your Gender ",
                pattern: {
                  value: /^[A-Za-z]+$/i,
                  message: "First Name is not as per the Rules ",
                },
              })}
            />
            Male
            <label>
              <input type="radio" value="Female" {...register("Gender")} />
              Female
            </label>
            <label>
              <input type="radio" value="Other" {...register("Gender")} />
              Other
            </label>
            {errors.Gender && (
              <p className="error-msg">{errors.Gender.message}</p>
            )}
          </div>

          <br></br>

          <div>
            <label>Role:</label>

            <select
              {...register("role", {
                required: "Please select your role",
              })}
            >
              <option value="">Select Role </option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="manager">Manager</option>
              <option value="developer">Developer</option>
            </select>

            {errors.role && <p className="error-msg">{errors.role.message}</p>}
          </div>

          <br></br>

          <div>
            <label>Website URL:</label>

            <input
              type="url"
              placeholder="https://example.com"
              {...register("website", {
                required: "Website URL is required",
                pattern: {
                  value: /^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/\S*)?$/,
                  message: "Enter a valid URL",
                },
              })}
            />
            {errors.website && (
              <p className="error-msg">{errors.website.message}</p>
            )}
          </div>
          <br></br>
          <div>
            <label>Date of Birth:</label>

            <input
              type="date"
              {...register("dob", {
                required: "Date of birth is required",
              })}
            />

            {errors.dob && <p className="error-msg">{errors.dob.message}</p>}
          </div>

          <br></br>
          {success && (
            <p className="success-msg">Form Submitted Successfully ! </p>
          )}
          <div className="ReactForm-btn">
            <input
              className="submit-btn"
              type="submit"
              disabled={isSubmitting}
              value={isSubmitting ? "Submitting" : "Submited"} // This button changes text and disables itself while submitting
            />
          </div>
        </div>
      </form>
    </>
  );
}
export default ReactForm;
