const API_URL = 'http://localhost:3000'

// SignUp — creates a new account (always role "user").
const create = async (user) => {
  try {
    const response = await fetch(`${API_URL}/api/users`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    })
    return await response.json()
  } catch (err) {
    console.error('Error signing up:', err)
    return { error: 'Could not reach the server.' }
  }
}

export { create }
