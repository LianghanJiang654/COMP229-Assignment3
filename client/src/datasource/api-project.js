const API_URL = 'http://localhost:3000'

export const listProjects = async () => {
  try {
    const response = await fetch(`${API_URL}/api/projects`)
    return await response.json()
  } catch (err) {
    console.error('Error fetching projects:', err)
  }
}

export const createProject = async (project, token) => {
  try {
    const response = await fetch(`${API_URL}/api/projects`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(project)
    })
    return await response.json()
  } catch (err) {
    console.error('Error creating project:', err)
  }
}

export const updateProject = async (id, project, token) => {
  try {
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(project)
    })
    return await response.json()
  } catch (err) {
    console.error('Error updating project:', err)
  }
}

export const deleteProject = async (id, token) => {
  try {
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    })
    return await response.json()
  } catch (err) {
    console.error('Error deleting project:', err)
  }
}
