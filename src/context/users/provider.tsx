import { useEffect, useState } from "react"
import { UsersContext } from "./context"
import { getUsers, searchUsers } from "@/api/users"
import type { User } from "@/types/user"



export const UsersProvider = ({ children }: { children: React.ReactNode }) => {
  const LIMIT = 20
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const [total, setTotal] = useState(0)
  const totalPage = Math.ceil(total / LIMIT)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        setError(null)
        setLoading(true)
        setUsers([])

        const skip = page * LIMIT

        const data = search
          ? await searchUsers(search, LIMIT, skip)
          : await getUsers(LIMIT, skip)

        setUsers(data.users)
        setTotal(data.total)

      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError("Something went wrong")
        }
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [page, search])

  return (
    <UsersContext.Provider
      value={{
        users,
        loading,
        page,
        totalPage,
        total,
        search,
        limit: LIMIT,
        error,
        setPage,
        setSearch,
      }}
    >
      {children}
    </UsersContext.Provider>
  )
}