import { useState } from 'react'
import { getSavedUser } from '../services/api'
import type { UserProfile } from '../types'

export const useAuth = () => {
  const [user, setUser] = useState<UserProfile | null>(() => getSavedUser())

  return {
    user,
    isAuthenticated: Boolean(user),
    setUser,
    logout: () => {
      localStorage.removeItem('main_bridge_demo_user')
      setUser(null)
    }
  }
}
