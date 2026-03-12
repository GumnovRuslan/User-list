import type { User } from "@/types/user"
import { UserCard } from "../../ui/user_card"
import cn from "classnames"
import { Pagination } from "@/components/ui/pagination"

type TProps = {
  users: User[]
}

export const UserList = ({users}: TProps) => {
  const tabsTitle = ['User', 'Details', 'Loaction', 'Address']

  return (
    <div className="relative flex flex-col gap-3 h-full w-full">
      <div className={cn(
        "hidden",
        'sm:grid gap-4 grid-cols-[1.5fr_2fr_1fr_1fr] px-10'
      )}>
        {tabsTitle.map(title => (
          <span key={title} className="text-sm font-semibold uppercase">
            {title}
          </span>
        ))}
      </div>

      <div className={cn(
        "flex flex-col gap-3 px-5 pb-20 overflow-auto",
      )}>
        {users?.map((user) => (
          <UserCard user={user} key={user.id}/>
        ))}
      </div>

      <Pagination/>

    </div>
  )
}