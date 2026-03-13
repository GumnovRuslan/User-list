import cn from "classnames"
import { Pagination } from "@/components/ui/pagination"
import { AnimatePresence } from "motion/react"
import { useUsers } from "@/context/users/hook"
import { Loader } from "@/components/ui/loader"
import { ErrorState } from "@/components/ui/error_state"
import { NotFoundState } from "@/components/ui/not_found_state"
import { UserCard } from "@/components/ui/user_card"

export const UserList = () => {
  const {users, loading, error, total, limit} = useUsers()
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

      <div className={cn("px-5 py-1 pb-20 overflow-auto")}>
        <AnimatePresence mode="wait">
          {(!error && !loading && users.length > 0) && (
            <div className="flex flex-col gap-3 ">
              {users.map((user, i) => (
              <UserCard user={user} id={i} key={user.id}/>
            ))}
            </div>
          )}

          {(!error && loading && !users.length) && (
            <Loader text={'Loading'} className="h-100"/>
          )}

          {(!error && !loading && users.length == 0) && (
            <NotFoundState text={"Not found users"} className="h-100"/>
          )}

          {error && (
            <ErrorState error={error} className="h-100"/>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {(users.length || total > limit) && (
          <Pagination/>
        )}
      </AnimatePresence>
    </div>
  )
}