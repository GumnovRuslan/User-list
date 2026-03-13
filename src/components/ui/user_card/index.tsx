import type { User } from "@/types/user"
import cn from "classnames"
import { motion } from "motion/react"

type TProps = {
  user: User;
  id?: number;
}

export const UserCard = ({ user, id = 0 }: TProps) => {
  return (
    <motion.div 
      initial={{opacity: 0, scale: 0.95}}
      animate={{opacity: 1, scale: 1}}
      exit={{opacity: 0, scale: 0.9}}
      transition={{delay: id*0.015, duration: 0.05}}
      className={cn(
        "grid grid-row-4 gap-4 items-center bg-white px-5 py-4 shadow-sm rounded-2xl border-gray-100 outline outline-blue-500/0 transition-color duration-100",
        "hover:outline-blue-500/25",
        "sm:grid-cols-[1.5fr_2fr_1fr_1fr]"
      )}
    >

      {/* User */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-11 aspect-square rounded-full border border-gray-200 shadow overflow-hidden">
          <img className="" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
        </div>

        <div className="flex flex-col min-w-0 ">
          <span className="text-md font-semibold truncate" title={`${user.firstName} ${user.lastName}`}>
            {user.firstName} {user.lastName}
          </span>

          <span className="text-gray-400 text-sm font-semibold ">
            {user.role}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col min-w-0">
        <span className="font-semibold truncate" title={user.email}>
          {user.email}
        </span>

        <span className="font-medium truncate" title={user.phone}>
          {user.phone}
        </span>
      </div>

      {/* Location */}
      <div className="flex flex-col min-w-0 ">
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

    </motion.div>
  )
}