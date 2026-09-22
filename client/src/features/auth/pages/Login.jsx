import React, { useState } from 'react'
import '../auth.scss'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const {loading , handleLogin} = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const [showPassword, setShowPassword] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleLogin({email,password})
        navigate('/')
    }
    const navigate = useNavigate()

    if(loading){
        return <main><h1>Loading...</h1></main>
    }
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
              Analyze your resume, identify skill gaps, and discover
              what you need to improve for the career you want.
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
            <span className="form-eyebrow">YOUR CAREER, ANALYZED</span>

            <h2>Welcome back</h2>

            <p>
              Sign in to continue analyzing your career path.
            </p>
          </div>


          <form className="login-form" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="input-group">

              <label htmlFor="email">
                Email address
              </label>

              <div className="input-wrapper">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                  />

                  <path d="m3 7 9 6 9-6" />
                </svg>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  onChange={(e) => {setEmail(e.target.value)}}
                />

              </div>

            </div>


            {/* Password */}
            <div className="input-group">

              <div className="password-label">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  Forgot password?
                </button>

              </div>

              <div className="input-wrapper">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect
                    x="4"
                    y="10"
                    width="16"
                    height="11"
                    rx="2"
                  />

                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  onChange={(e) => {setPassword(e.target.value)}}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>

              </div>

            </div>


            {/* Remember */}
            <div className="form-options">

              <label className="remember">

                <input type="checkbox" />

                <span className="custom-checkbox"></span>

                Keep me signed in

              </label>

            </div>


            {/* Submit */}
            <button
              type="submit"
              className="login-button"
            >
              <span>Analyze my career</span>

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
          <button
            className="google-button"
            type="button"
          >
            <span className="google-icon">
              G
            </span>

            Continue with Google
          </button>


          {/* Signup */}
          <p className="signup-text">

            New here?

            <button type="button" onClick={() => navigate("/register")}>
              Create your account
            </button>
            

          </p>


          <div className="privacy-text">
            Your resume data is private and secure.
          </div>

        </div>

      </section>

    </main>
  )
}

export default Login