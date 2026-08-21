// Small helper around localStorage for storing the signed-in user + JWT,
// so any component can check "am I signed in?" / "am I admin?" synchronously.

const authenticate = (data, next) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jwt', JSON.stringify(data))
  }
  if (next) next()
}

const isAuthenticated = () => {
  if (typeof window === 'undefined') return false
  const stored = localStorage.getItem('jwt')
  if (!stored) return false
  try {
    return JSON.parse(stored)
  } catch (err) {
    return false
  }
}

const isAdmin = () => {
  const auth = isAuthenticated()
  return !!auth && auth.user && auth.user.role === 'admin'
}

const clearJWT = (next) => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jwt')
  }
  if (next) next()
}

const getToken = () => {
  const auth = isAuthenticated()
  return auth ? auth.token : null
}

export default { authenticate, isAuthenticated, isAdmin, clearJWT, getToken }
