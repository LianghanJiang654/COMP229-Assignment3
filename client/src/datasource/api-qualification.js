const API_URL = 'http://localhost:3000'

export const listQualifications = async () => {
  try {
    const response = await fetch(`${API_URL}/api/qualifications`)
    return await response.json()
  } catch (err) {
    console.error('Error fetching qualifications:', err)
  }
}

export const createQualification = async (qualification, token) => {
  try {
    const response = await fetch(`${API_URL}/api/qualifications`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(qualification)
    })
    return await response.json()
  } catch (err) {
    console.error('Error creating qualification:', err)
  }
}

export const updateQualification = async (id, qualification, token) => {
  try {
    const response = await fetch(`${API_URL}/api/qualifications/${id}`, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(qualification)
    })
    return await response.json()
  } catch (err) {
    console.error('Error updating qualification:', err)
  }
}

export const deleteQualification = async (id, token) => {
  try {
    const response = await fetch(`${API_URL}/api/qualifications/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    })
    return await response.json()
  } catch (err) {
    console.error('Error deleting qualification:', err)
  }
}
