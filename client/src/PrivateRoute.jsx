import React from 'react'
import { Navigate } from 'react-router-dom'
import auth from './auth-helper'

// Gates a route behind "must be signed in AND role === admin" — used to protect
// the create/edit/delete controls on Project, Qualification, and Contact.
export default function PrivateRoute({ children }) {
  if (!auth.isAdmin()) {
    return <Navigate to="/signin" replace />
  }
  return children
}
