import { useEffect, useState } from "react"
import { UsersContext } from "./context"
import { getUsers, searchUsers } from "@/api/users"
import type { User } from "@/types/user"

const LIMIT = 20

export const UsersProvider = ({ children }: { children: React.ReactNode }) => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const [total, setTotal] = useState(0)
  const totalPage = Math.ceil(total / LIMIT)

  useEffect(() => {
    async function load() {
      setLoading(true)

      const skip = page * LIMIT

      const data = search
        ? await searchUsers(search, LIMIT, skip)
        : await getUsers(LIMIT, skip)

      setUsers(data.users)
      setTotal(data.total)

      setLoading(false)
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
        setPage,
        setSearch,
      }}
    >
      {children}
    </UsersContext.Provider>
  )
}