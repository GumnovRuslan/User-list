import type { UsersResponse } from "../types/user"

const BASE_URL = "https://dummyjson.com"

export async function getUsers(limit = 10, skip = 0): Promise<UsersResponse> {
  const res = await fetch(`${BASE_URL}/users?limit=${limit}&skip=${skip}`)
  return res.json()
}

export async function searchUsers(query: string, limit = 10, skip = 0) {
  const res = await fetch(`${BASE_URL}/users/search?q=${query}&limit=${limit}&skip=${skip}`)
  return res.json()
}