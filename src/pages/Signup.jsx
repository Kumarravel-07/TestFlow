import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function clearFieldError(fieldName) {
    setErrors({
      ...errors,
      [fieldName]: ''
    })
  }

  function handleSignup(event) {
    event.preventDefault()
    const newErrors = {}

    if (fullName.trim() === '') {
      newErrors.fullName = 'Enter your full name.'
    }
    if (email.trim() === '') {
      newErrors.email = 'Enter your email address.'
    }
    if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.'
    }
    if (confirmPassword === '') {
      newErrors.confirmPassword = 'Confirm your password.'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    navigate('/')
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSignup}>
        <h1>TestFlow Signup</h1>
        <label htmlFor="signup-name">Full Name</label>
        <input
          id="signup-name"
          value={fullName}
          onChange={(event) => {
            setFullName(event.target.value)
            clearFieldError('fullName')
          }}
        />
        {errors.fullName && <p className="field-error">{errors.fullName}</p>}

        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearFieldError('email')
          }}
        />
        {errors.email && <p className="field-error">{errors.email}</p>}

        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            clearFieldError('password')
          }}
        />
        {errors.password && <p className="field-error">{errors.password}</p>}

        <label htmlFor="signup-confirm">Confirm Password</label>
        <input
          id="signup-confirm"
          type="password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            clearFieldError('confirmPassword')
          }}
        />
        {errors.confirmPassword && <p className="field-error">{errors.confirmPassword}</p>}

        <button type="submit" className="primary-button auth-button">Signup</button>
        <p>Already have an account? <Link to="/">Login</Link></p>
      </form>
    </main>
  )
}

export default Signup
