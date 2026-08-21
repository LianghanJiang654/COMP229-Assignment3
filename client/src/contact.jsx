import React, { useState, useEffect } from 'react'
import '../src/contact.css'
import { createContact, listContacts, deleteContact } from './datasource/api-contact'
import auth from './auth-helper'

export default function Contact() {
  const [values, setValues] = useState({ firstname: '', lastname: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [messages, setMessages] = useState([])
  const admin = auth.isAdmin()

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value })
  }

  const loadMessages = async () => {
    if (!admin) return
    const auth_ = auth.isAuthenticated()
    const data = await listContacts(auth_.token)
    if (data && !data.error) setMessages(data)
  }

  useEffect(() => {
    loadMessages()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const clickSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const data = await createContact(values)
    if (data && data.error) {
      setError(data.error)
      return
    }
    setSubmitted(true)
    setValues({ firstname: '', lastname: '', email: '' })
    loadMessages()
  }

  const removeMessage = async (id) => {
    const auth_ = auth.isAuthenticated()
    await deleteContact(id, auth_.token)
    loadMessages()
  }

  return (
    <>
      <p>Contact</p>
      <form id="ffp" onSubmit={clickSubmit}>
        <label htmlFor="myFName"> *First Name: </label>
        <input
          type="text"
          id="myFName"
          name="myFName"
          required
          autoFocus
          value={values.firstname}
          onChange={handleChange('firstname')}
        /> <br /><br />

        <label htmlFor="myLName"> *Last Name: </label>
        <input
          type="text"
          id="myLName"
          name="myLName"
          required
          value={values.lastname}
          onChange={handleChange('lastname')}
        /> <br /><br />

        <label htmlFor="myEmail"> *Email: </label>
        <input
          type="email"
          id="myEmail"
          name="myEmail"
          required
          value={values.email}
          onChange={handleChange('email')}
        /> <br /><br />

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {submitted && <p style={{ color: 'green' }}>Thanks — your message was saved!</p>}

        <input type="submit" className="submit" value="Submit" /> <br />
      </form>
      <br />
      <p><i>Call me on: <strong>888.555.5555</strong></i></p>
      <p>facebook: www.xyz.facebook.com</p>
      <p>email: xyz@yahoo.com</p>

      {admin && (
        <div style={{ marginTop: 30 }}>
          <h3>Submitted Messages (Admin only)</h3>
          {messages.length === 0 ? (
            <p>No messages yet.</p>
          ) : (
            <table border="1" cellPadding="6">
              <thead>
                <tr><th>First Name</th><th>Last Name</th><th>Email</th><th /></tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m._id}>
                    <td>{m.firstname}</td>
                    <td>{m.lastname}</td>
                    <td>{m.email}</td>
                    <td><button onClick={() => removeMessage(m._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </>
  )
}
