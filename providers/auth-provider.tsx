'use client'

import { ReactNode, createContext, useEffect, useMemo, useState } from 'react'

import { api } from '@/lib/api'
import { AuthResponse, LoginPayload, RegisterPayload, User } from '@/types/api'

const STORAGE_KEY = 'conectatech.auth'

export type AuthContextValue = {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (payload: LoginPayload) => Promise<User>
  register: (payload: RegisterPayload) => Promise<User>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
AuthContext.displayName = 'AuthContext'

function persistAuthPayload(payload: AuthResponse | null) {
  if (typeof window === 'undefined') {
    return
  }

  if (!payload) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

function getCachedAuth(): AuthResponse | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as AuthResponse
  } catch (error) {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const cached = getCachedAuth()

    if (cached) {
      setUser(cached.user)
      setToken(cached.token)
    }

    setIsLoading(false)
  }, [])

  const handleAuthChange = (payload: AuthResponse) => {
    setUser(payload.user)
    setToken(payload.token)
    persistAuthPayload(payload)
  }

  const login = async (payload: LoginPayload) => {
    const response = await api.login(payload)
    handleAuthChange(response)
    return response.user
  }

  const register = async (payload: RegisterPayload) => {
    const response = await api.register(payload)
    handleAuthChange(response)
    return response.user
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    persistAuthPayload(null)
  }

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, isLoading, login, register, logout }),
    [user, token, isLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
