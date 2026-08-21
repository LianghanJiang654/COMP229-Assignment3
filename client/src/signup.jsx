import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { create } from './datasource/api-user'

export default function SignUp() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value })
  }

  const clickSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const data = await create({ name: values.name, email: values.email, password: values.password })
    if (data && data.error) {
      setError(data.error)
    } else {
      setSuccess(true)
      setTimeout(() => navigate('/signin'), 1200)
    }
  }

  if (success) {
    return (
      <div style={{ maxWidth: 420, margin: '40px auto' }}>
        <h2>Account created!</h2>
        <p>Redirecting you to Sign In…</p>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px auto' }}>
      <h2>Sign Up</h2>
      <form onSubmit={clickSubmit}>
        <div>
          <label htmlFor="name">Name</label><br />
          <input id="name" required value={values.name} onChange={handleChange('name')} />
        </div>
        <br />
        <div>
          <label htmlFor="email">Email</label><br />
          <input type="email" id="email" required value={values.email} onChange={handleChange('email')} />
        </div>
        <br />
        <div>
          <label htmlFor="password">Password</label><br />
          <input
            type="password"
            id="password"
            required
            minLength={6}
            value={values.password}
            onChange={handleChange('password')}
          />
        </div>
        <br />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="submit">Sign Up</button>
      </form>
      <p>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>
    </div>
  )
}
