import type { UsersResponse } from "../types/user"

const BASE_URL = import.meta.env.VITE_API_URL

async function request<T>(url: string): Promise<T> {
  try {
    const res = await fetch(`${BASE_URL}${url}`)

    if (!res.ok) {
      throw new Error(`API Error: ${res.status} ${res.statusText}`)
    }

    return await res.json()
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }

    throw new Error("Unknown network error")
  }
}

export function getUsers(limit = 10, skip = 0) {
  return request<UsersResponse>(`/users?limit=${limit}&skip=${skip}`)
}

export function searchUsers(query: string, limit = 10, skip = 0) {
  return request<UsersResponse>(`/users/search?q=${query}&limit=${limit}&skip=${skip}`)
}