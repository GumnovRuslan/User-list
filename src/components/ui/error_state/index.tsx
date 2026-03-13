import cn from "classnames"
import { motion } from "motion/react"

type TProps = {
  className?: string
  error: string
}

export const ErrorState = ({error, className = ''}: TProps) => {
  return (
    <motion.div 
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      className={cn("flex flex-col gap-5 items-center justify-center", className)}
    >
      <span className="font-semibold text-xl text-gray-400">
        {error}
      </span>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Reload
      </button>
    </motion.div>
  )
}