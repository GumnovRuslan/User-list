import { createContext } from "react"
import type { User } from "@/types/user"

export type UsersContextType = {
  users: User[]
  loading: boolean
  page: number
  totalPage: number
  total: number
  search: string
  limit: number
  error: string | null
  setPage: (page: number) => void
  setSearch: (value: string) => void
}

export const UsersContext = createContext<UsersContextType | null>(null)