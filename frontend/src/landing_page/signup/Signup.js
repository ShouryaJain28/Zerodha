
import React from "react";
import "./Signup.css";

function Signup() {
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

          <form>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                minLength="6"
                required
              />
              <small>Minimum 6 characters</small>
            </div>

            <div className="terms">
              <input type="checkbox" required />
              <p>
                I agree to the <a href="/terms">Terms & Conditions</a>
                and <a href="/privacy">Privacy Policy</a>.
              </p>
            </div>

            <button type="submit" className="signup-button">
              Create Account <span>→</span>
            </button>
          </form>

          <div className="login-section">
            Already have an account?
            <a href="/login"> Login</a>
          </div>

          <div className="secure-note">
            🔒 Your information is kept secure.
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;
