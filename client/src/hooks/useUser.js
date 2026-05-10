import { useState, useEffect } from 'react'

export function useUser() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate user loading from localStorage or API
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      // Default to free_user
      setUser({ id: 'guest', role: 'free_user' })
    }
    setLoading(false)
  }, [])

  const setUserRole = (role) => {
    const updatedUser = { ...user, role }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }

  return { user, loading, setUserRole }
}
