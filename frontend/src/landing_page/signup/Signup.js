
import React, { useState } from "react";
import "./Signup.css";

function Signup() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const dashboardUrl =
    process.env.REACT_APP_DASHBOARD_URL ||
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3001");

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const apiBaseUrl = (
      process.env.REACT_APP_API_URL ||
      (process.env.NODE_ENV === "production" ? "" : "http://localhost:3002")
    ).replace(/\/+$/, "");

    if (!apiBaseUrl) {
      setErrorMessage("Signup API is not configured. Set REACT_APP_API_URL and rebuild the frontend.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${apiBaseUrl}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          email: formData.get("email"),
          mobile: formData.get("mobile"),
          password: formData.get("password"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to create your account. Please try again.");
      }

      setSuccessMessage(result.message || "Account created successfully.");
      form.reset();
    } catch (error) {
      setErrorMessage(error.message || "Unable to connect to the signup service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-wrapper">

        {/* Left Section */}
        <div className="signup-intro">
          <span className="intro-tag">WELCOME TO ZERODHA</span>

          <h1>
            Start your <br />
            investment <span>journey.</span>
          </h1>

          <p>
            Create your account and take the first step
            towards smarter investing.
          </p>

          <div className="benefits">
            <div className="benefit-item">
              <span>✓</span>
              <p>Easy and secure account creation</p>
            </div>

            <div className="benefit-item">
              <span>✓</span>
              <p>Simple investing experience</p>
            </div>

            <div className="benefit-item">
              <span>✓</span>
              <p>Manage your investments in one place</p>
            </div>
          </div>

          <div className="intro-decoration">Z</div>
        </div>

        {/* Right Section */}
        <div className="signup-card">
          <div className="card-heading">
            <h2>Create your account</h2>
            <p>Enter your details to get started.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="signup-full-name">Full Name</label>
              <input
                id="signup-full-name"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                minLength="2"
                maxLength="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-mobile">Mobile Number</label>
              <input
                id="signup-mobile"
                type="tel"
                name="mobile"
                placeholder="Enter your mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                name="password"
                placeholder="Create a password"
                minLength="8"
                maxLength="128"
                required
              />
              <small>8 to 128 characters</small>
            </div>

            <div className="terms">
              <input id="signup-terms" type="checkbox" required />
              <p>
                <label htmlFor="signup-terms">I agree to the </label>
                <a href="/terms">Terms & Conditions</a>
                and <a href="/privacy">Privacy Policy</a>.
              </p>
            </div>

            <div className="signup-feedback" aria-live="polite">
              {errorMessage && <p className="signup-error" role="alert">{errorMessage}</p>}
              {successMessage && <p className="signup-success" role="status">{successMessage}</p>}
            </div>

            {successMessage && dashboardUrl ? (
              <a className="signup-button dashboard-link" href={dashboardUrl}>
                Continue to Dashboard <span>→</span>
              </a>
            ) : successMessage ? (
              <p className="signup-error">
                Set REACT_APP_DASHBOARD_URL to continue to your dashboard.
              </p>
            ) : (
              <button type="submit" className="signup-button" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Create Account"} <span>→</span>
              </button>
            )}
          </form>

          <div className="secure-note">
            🔒 Your information is kept secure.
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;
