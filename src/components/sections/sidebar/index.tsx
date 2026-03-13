import { useUsers } from "@/context/users/hook"
import { UsersIcon } from "@/components/icons"
import { Counter } from "@/components/ui/counter"
import cn from "classnames"

export const Sidebar = () => {
  const { total } = useUsers()

  return (
    <div className={cn(
      "fixed left-full invisible ",
      'xl:flex xl:flex-col xl:gap-5 xl:w-[20%] xl:static visible'
    )}>
      <div className="py-5 border-b-2 border-gray-100">
        <span className="block text-3xl font-bold mb-2">Users</span>

        <div className="flex items-center gap-3">
          <span className="text-blue-700 w-7 h-7">
            <UsersIcon/>
          </span>
          <Counter 
            className="text-2xl font-semibold" 
            from={0} 
            to={total} 
            durationSpeed={1}
          />
        </div>
      </div>

      <div className="grow border-b-2 border-gray-100">
        {/* filter */}
        <span className="font-semibold text-gray-400">
          There must be a filter
        </span>
      </div>
    </div>
  )
}