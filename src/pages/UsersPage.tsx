import { Sidebar } from "@/components/sections/sidebar"
import { UserList } from "@/components/sections/user_list"
import { useUsers } from "@/context/users/hook"
import cn from "classnames"

export const UsersPage = () => {
  const { users } = useUsers()

  return (
    <div className={cn(
      "relative flex gap-10 h-full overflow-auto min-h-0 py-5",
      'md:px-7',
      "2xl:px-15"
    )}>
      <Sidebar />
      <UserList users={users}/>
    </div>
  )
}