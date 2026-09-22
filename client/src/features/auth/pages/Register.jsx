import React, { useState } from "react";
import "../auth.scss";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [showPassword, setShowPassword] = useState(false);

  const {loading , handleRegister} = useAuth()
  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({username,email,password})
    navigate('/')
  };
  const navigate = useNavigate();
  return (
    <main className="login-page">
      {/* Background */}
      <div className="grid-background"></div>
      <div className="ai-glow ai-glow-one"></div>
      <div className="ai-glow ai-glow-two"></div>

      <section className="login-container">
        {/* ================= LEFT ================= */}
        <div className="login-visual">
          <div className="brand">
            <div className="brand-mark">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>Gaply</span>
          </div>

          <div className="visual-content">
            <div className="ai-badge">
              <span className="status-dot"></span>
              AI-powered resume analysis
            </div>

            <h1>
              Know what's
              <br />
              missing from
              <br />
              your <span>resume.</span>
            </h1>

            <p>
              Analyze your resume, identify skill gaps, and discover what you
              need to improve for the career you want.
            </p>

            {/* Resume Analysis Card */}
            <div className="analysis-card">
              <div className="analysis-header">
                <div>
                  <span className="mini-label">RESUME ANALYSIS</span>
                  <h3>Software Engineer</h3>
                </div>

                <span className="analysis-score">78%</span>
              </div>

              <div className="progress">
                <div className="progress-fill"></div>
              </div>

              <div className="gap-list">
                <div className="gap-item">
                  <div className="gap-icon">✓</div>
                  <div>
                    <strong>React</strong>
                    <span>Strong match</span>
                  </div>
                </div>

                <div className="gap-item">
                  <div className="gap-icon warning">!</div>
                  <div>
                    <strong>System Design</strong>
                    <span>Skill gap detected</span>
                  </div>
                </div>

                <div className="gap-item">
                  <div className="gap-icon warning">!</div>
                  <div>
                    <strong>Cloud / AWS</strong>
                    <span>Could strengthen</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="visual-footer">
            <span>Skills</span>
            <span>Experience</span>
            <span>ATS</span>
            <span>Career Path</span>
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="login-card">
          <div className="card-header">
            <span className="form-eyebrow">START YOUR CAREER ANALYSIS</span>

            <h2>Create your account</h2>

            <p>
              Build your profile and let AI identify the gaps between your
              resume and your career goals.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {/* Username */}
            <div className="input-group">
              <label htmlFor="name">Username</label>

              <div className="input-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 20c.8-3.4 3.2-5 7-5s6.2 1.6 7 5" />
                </svg>

                <input
                  id="username"
                  type="text"
                  placeholder="Your Username"
                  required
                  onChange={(e)=>{setUsername(e.target.value)}}
                />
              </div>
            </div>

            {/* Email */}
            <div className="input-group">
              <label htmlFor="email">Email address</label>

              <div className="input-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />

                  <path d="m3 7 9 6 9-6" />
                </svg>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  onChange={(e)=>{setEmail(e.target.value)}}
                />
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />

                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  onChange={(e)=>{setPassword(e.target.value)}}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div className="input-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>

                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            {/* Terms */}
            <div className="form-options">
              <label className="remember">
                <input type="checkbox" required />

                <span className="custom-checkbox"></span>

                <span>
                  I agree to the
                  <button type="button" className="terms-link">
                    Terms & Privacy Policy
                  </button>
                </span>
              </label>
            </div>

            {/* Register Button */}
            <button type="submit" className="login-button">
              <span>Create my account</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>
          </form>

          {/* Divider */}
          <div className="divider">
            <span>OR</span>
          </div>

          {/* Google */}
          <button className="google-button" type="button">
            <span className="google-icon">G</span>
            Sign up with Google
          </button>

          {/* Login */}
          <p className="signup-text">
            Already have an account?
            <button type="button" onClick={() => navigate("/login")}>
              Sign in
            </button>
          </p>

          <div className="privacy-text">
            Your resume data is private and secure.
          </div>
        </div>
      </section>
    </main>
  );
};

export default Register;
