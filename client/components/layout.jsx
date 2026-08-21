import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import football1 from '../src/assets/football1.jfif'
import auth from '../src/auth-helper'
import { signout } from '../src/datasource/api-auth'

export default function Layout() {
  const navigate = useNavigate()
  const isAuthenticated = auth.isAuthenticated()
  const isAdmin = auth.isAdmin()

  const clickSignOut = () => {
    signout().then(() => {
      auth.clearJWT(() => navigate('/'))
    })
  }

  return (
    <>
      <img src={football1} alt="football" className="football" width="50px" height="50px" />
      <h1>My Portfolio</h1>

      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/education">Education</Link>| <Link to="/project">Project</Link>| <Link to="/contact">Contact</Link>
        {isAuthenticated ? (
          <>
            {' '}| <span>{isAuthenticated.user?.name} {isAdmin && '(Admin)'}</span>
            {' '}| <button onClick={clickSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            {' '}| <Link to="/signin">Sign In</Link>| <Link to="/signup">Sign Up</Link>
          </>
        )}
      </nav>
      <br />
      <hr />
    </>
  )
}
