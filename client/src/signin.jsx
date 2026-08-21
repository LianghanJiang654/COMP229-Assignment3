import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signin } from './datasource/api-auth'
import auth from './auth-helper'

export default function SignIn() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value })
  }

  const clickSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const data = await signin({ email: values.email, password: values.password })
    if (data && data.error) {
      setError(data.error)
    } else {
      auth.authenticate(data, () => {
        navigate('/')
      })
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px auto' }}>
      <h2>Sign In</h2>
      <form onSubmit={clickSubmit}>
        <div>
          <label htmlFor="email">Email</label><br />
          <input
            type="email"
            id="email"
            required
            value={values.email}
            onChange={handleChange('email')}
          />
        </div>
        <br />
        <div>
          <label htmlFor="password">Password</label><br />
          <input
            type="password"
            id="password"
            required
            value={values.password}
            onChange={handleChange('password')}
          />
        </div>
        <br />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="submit">Sign In</button>
      </form>
      <p>
        Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  )
}
