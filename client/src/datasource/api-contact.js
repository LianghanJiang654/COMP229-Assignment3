const API_URL = 'http://localhost:3000'

// Public — anyone can submit the Contact form.
export const createContact = async (contact) => {
  try {
    const response = await fetch(`${API_URL}/api/contacts`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(contact)
    })
    return await response.json()
  } catch (err) {
    console.error('Error submitting contact form:', err)
  }
}

// Admin-only — list every message that's been submitted.
export const listContacts = async (token) => {
  try {
    const response = await fetch(`${API_URL}/api/contacts`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return await response.json()
  } catch (err) {
    console.error('Error fetching contacts:', err)
  }
}

export const deleteContact = async (id, token) => {
  try {
    const response = await fetch(`${API_URL}/api/contacts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    })
    return await response.json()
  } catch (err) {
    console.error('Error deleting contact:', err)
  }
}
