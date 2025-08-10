import type { User } from '@/models/user'
import { create } from 'zustand'

export interface AuthState {
  token: string | null
  profile: User | null
  setToken: (newToken: string | null) => void
  setProfile: (newUser: User | null) => void
}

export const authStore = create<AuthState>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  profile: null,
  setToken: (newToken) => {
    if (typeof window !== 'undefined') {
      if (newToken) localStorage.setItem('token', newToken)
      else localStorage.removeItem('token')
    }
    set({ token: newToken })
  },
  setProfile: (newUser) => set({ profile: newUser }),
}))
