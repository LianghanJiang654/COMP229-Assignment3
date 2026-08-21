import React, { useState, useEffect } from 'react'
import '../src/education.css'
import {
  listQualifications,
  createQualification,
  updateQualification,
  deleteQualification
} from './datasource/api-qualification'
import auth from './auth-helper'

const emptyForm = { title: '', firstname: '', lastname: '', email: '', completion: '', description: '' }

export default function Education() {
  const [qualifications, setQualifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [values, setValues] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const admin = auth.isAdmin()

  const load = () => {
    setLoading(true)
    listQualifications().then((data) => {
      if (data && !data.error) setQualifications(data)
      setLoading(false)
    })
  }

  useEffect(() => {
    load()
  }, [])

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value })
  }

  const resetForm = () => {
    setValues(emptyForm)
    setEditingId(null)
  }

  const clickSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const token = auth.isAuthenticated().token
    const data = editingId
      ? await updateQualification(editingId, values, token)
      : await createQualification(values, token)
    if (data && data.error) {
      setError(data.error)
      return
    }
    resetForm()
    load()
  }

  const editItem = (item) => {
    setEditingId(item._id)
    setValues({
      title: item.title || '',
      firstname: item.firstname || '',
      lastname: item.lastname || '',
      email: item.email || '',
      completion: item.completion || '',
      description: item.description || ''
    })
  }

  const removeItem = async (id) => {
    const token = auth.isAuthenticated().token
    await deleteQualification(id, token)
    load()
  }

  if (loading) return <div style={{ padding: 20 }}>Loading education history…</div>

  return (
    <div style={{ padding: 20 }}>
      <p className="worksTitle">Education Qualification</p>

      {qualifications.length === 0 ? (
        <p>No qualifications added yet.</p>
      ) : (
        qualifications.map((q) => (
          <div key={q._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: 15 }}>
            <h3>{q.title}</h3>
            <p><strong>Name:</strong> {q.firstname} {q.lastname}</p>
            <p><strong>Email:</strong> {q.email}</p>
            {q.completion && <p><strong>Completed:</strong> {q.completion}</p>}
            {q.description && <p>{q.description}</p>}
            {admin && (
              <>
                <button onClick={() => editItem(q)}>Edit</button>{' '}
                <button onClick={() => removeItem(q._id)}>Delete</button>
              </>
            )}
          </div>
        ))
      )}

      {admin && (
        <div style={{ marginTop: 30, maxWidth: 480 }}>
          <h3>{editingId ? 'Edit Qualification' : 'Add Qualification (Admin only)'}</h3>
          <form onSubmit={clickSubmit}>
            <label>Title</label><br />
            <input required value={values.title} onChange={handleChange('title')} /><br /><br />
            <label>First Name</label><br />
            <input required value={values.firstname} onChange={handleChange('firstname')} /><br /><br />
            <label>Last Name</label><br />
            <input required value={values.lastname} onChange={handleChange('lastname')} /><br /><br />
            <label>Email</label><br />
            <input type="email" required value={values.email} onChange={handleChange('email')} /><br /><br />
            <label>Completion Date</label><br />
            <input value={values.completion} onChange={handleChange('completion')} /><br /><br />
            <label>Description</label><br />
            <textarea value={values.description} onChange={handleChange('description')} /><br /><br />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit">{editingId ? 'Save Changes' : 'Add'}</button>{' '}
            {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
          </form>
        </div>
      )}
    </div>
  )
}
