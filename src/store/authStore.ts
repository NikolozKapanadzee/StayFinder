import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AdminSession } from '@/types'

interface AuthState {
  session: AdminSession | null
  login: (email: string, password: string) => boolean
  logout: () => void
  isAuthenticated: () => boolean
}

const ADMIN_EMAIL = 'admin@mail.com'
const ADMIN_PASSWORD = 'Pa55word'

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      login: (email, password) => {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({
            session: {
              email,
              loggedInAt: new Date().toISOString(),
            },
          })
          return true
        }
        return false
      },
      logout: () => set({ session: null }),
      isAuthenticated: () => get().session !== null,
    }),
    {
      name: 'stayfinder-admin-session',
    },
  ),
)
