const API_URL = 'http://localhost:3000'

const signin = async (user) => {
  try {
    const response = await fetch(`${API_URL}/auth/signin`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },

      body: JSON.stringify(user)
    })
    return await response.json()
  } catch (err) {
    console.error('Error signing in:', err)
    return { error: 'Could not reach the server.' }
  }
}

const signout = async () => {
  try {
    const response = await fetch(`${API_URL}/auth/signout`, {
      method: 'GET',

    })
    return await response.json()
  } catch (err) {
    console.error('Error signing out:', err)
  }
}

export { signin, signout }
