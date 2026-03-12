import type { User } from "@/types/user"
import cn from "classnames"

type TProps = {
  user: User
}

export const UserCard = ({ user }: TProps) => {
  return (
    <div className={cn(
      "grid grid-row-4 gap-4 items-center bg-white px-5 py-4 shadow-sm rounded-2xl border-gray-100",
      "sm:grid-cols-[1.5fr_2fr_1fr_1fr]"
    )}>

      {/* User */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-11 aspect-square rounded-full border overflow-hidden">
          <img className="" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
        </div>

        <div className="flex flex-col min-w-0">
          <span className="text-md font-semibold truncate" title={`${user.firstName} ${user.lastName}`}>
            {user.firstName} {user.lastName}
          </span>

          <span className="text-gray-400 text-sm font-semibold">
            {user.role}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col min-w-0">
        <span className="font-semibold truncate" title={user.email}>{user.email}</span>
        <span className="font-medium truncate" title={user.phone}>{user.phone}</span>
      </div>

      {/* Location */}
      <div className="flex flex-col min-w-0">
        <span className="font-medium truncate" title={user.company.name}>
          {user.company.name}
        </span>
        <span className="font-medium truncate" title={user.company.address.city}>
          {user.company.address.city}
        </span>
      </div>

      {/* Address */}
      <div className="flex flex-col min-w-0">
        <span className="font-medium truncate" title={user.address.address}>
          {user.address.address}
        </span>
        <span className="font-medium truncate" title={user.address.city}>
          {user.address.city}
        </span>
      </div>

    </div>
  )
}