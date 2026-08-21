import React, { useEffect, useState } from 'react'
import { listProjects, createProject, updateProject, deleteProject } from './datasource/api-project'
import auth from './auth-helper'

const emptyForm = { title: '', firstname: '', lastname: '', email: '', completion: '', description: '' }

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [values, setValues] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const admin = auth.isAdmin()

  const load = () => {
    setLoading(true)
    listProjects().then((data) => {
      if (data && !data.error) setProjects(data)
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
      ? await updateProject(editingId, values, token)
      : await createProject(values, token)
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
    await deleteProject(id, token)
    load()
  }

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading projects...</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Projects</h2>
      {projects.length === 0 ? (
        <p>No projects found in database.</p>
      ) : (
        <div className="project-list">
          {projects.map((item) => (
            <div key={item._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px' }}>
              <h3>{item.title}</h3>
              <p><strong>Owner:</strong> {item.firstname} {item.lastname}</p>
              <p><strong>Email:</strong> {item.email}</p>
              {item.completion && <p><strong>Completed:</strong> {item.completion}</p>}
              <p><strong>Description:</strong> {item.description}</p>
              {admin && (
                <>
                  <button onClick={() => editItem(item)}>Edit</button>{' '}
                  <button onClick={() => removeItem(item._id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {admin && (
        <div style={{ marginTop: 30, maxWidth: 480 }}>
          <h3>{editingId ? 'Edit Project' : 'Add Project (Admin only)'}</h3>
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
