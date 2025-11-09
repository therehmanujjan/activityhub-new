import React from 'react'
import '../auth.css';

export default function ActivityHubAuth({
  showLoginForm = true,
  setShowLoginForm,
  loginForm,
  setLoginForm,
  registerForm,
  setRegisterForm,
  handleLogin,
  handleRegister,
}) {
  return (
    <main>
      <section className="auth-container">
        <header>
          <h1 id="ah-title" className="auth-title">ActivityHub Pro</h1>
          <p style={{textAlign: 'center', marginBottom: '24px'}}>Team Management &amp; Project Tracking</p>
        </header>

        <div style={{display: 'flex', marginBottom: '24px', gap: '12px'}}>
          <button
            onClick={() => setShowLoginForm?.(true)}
            className="auth-button"
            style={{background: showLoginForm ? '#2563eb' : '#e5e7eb', color: showLoginForm ? '#fff' : '#2563eb'}}
          >
            Login
          </button>
          <button
            onClick={() => setShowLoginForm?.(false)}
            className="auth-button"
            style={{background: !showLoginForm ? '#2563eb' : '#e5e7eb', color: !showLoginForm ? '#fff' : '#2563eb'}}
          >
            Register
          </button>
        </div>

        {showLoginForm ? (
          <form className="auth-form" onSubmit={handleLogin}>
            <input
              type="text"
              inputMode="text"
              autoComplete="username"
              placeholder="Username"
              value={loginForm?.username || ''}
              onChange={(e) => setLoginForm?.({ ...loginForm, username: e.target.value })}
              className="auth-input"
              aria-label="Username"
              required
            />
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              value={loginForm?.password || ''}
              onChange={(e) => setLoginForm?.({ ...loginForm, password: e.target.value })}
              className="auth-input"
              aria-label="Password"
              required
            />
            <button className="auth-button" type="submit">
              Login
            </button>
            <div style={{textAlign: 'center', marginTop: '8px'}}>
              <a href="#" style={{fontSize: '0.9rem', color: '#2563eb', textDecoration: 'underline'}}>Forgot password?</a>
            </div>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              value={registerForm?.fullName || ''}
              onChange={(e) => setRegisterForm?.({ ...registerForm, fullName: e.target.value })}
              className="auth-input"
              aria-label="Full Name"
              required
            />
            <input
              type="text"
              placeholder="Username"
              value={registerForm?.username || ''}
              onChange={(e) => setRegisterForm?.({ ...registerForm, username: e.target.value })}
              className="auth-input"
              aria-label="Username"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={registerForm?.password || ''}
              onChange={(e) => setRegisterForm?.({ ...registerForm, password: e.target.value })}
              className="auth-input"
              aria-label="Password"
              required
            />
            <input
              type="text"
              placeholder="Department"
              value={registerForm?.department || ''}
              onChange={(e) => setRegisterForm?.({ ...registerForm, department: e.target.value })}
              className="auth-input"
              aria-label="Department"
              required
            />
            <button className="auth-button" type="submit">
              Register
            </button>
          </form>
        )}

      </section>
    </main>
  )
}