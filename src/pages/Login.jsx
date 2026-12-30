import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  function submitLogin(event) {
    event.preventDefault()
    if (email === '' || password === '') {
      setErrorMessage('Please enter email and password.')
      return
    }

    if (email === 'demo@testflow.com' && password === 'demo123') {
      setErrorMessage('')
      navigate('/dashboard')
    } else {
      setErrorMessage('Use demo@testflow.com and password demo123.')
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submitLogin}>
        <h1>TestFlow</h1>
        <p className="auth-subtitle">Software Test Management</p>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <label>Email</label>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button type="submit" className="primary-button auth-button">Login</button>
        <p>New user? <Link to="/signup">Create an account</Link></p>
      </form>
    </main>
  )
}

export default Login
