import cn from "classnames";
import { motion } from "framer-motion"

type TProps = {
  className?: string;
  text?: string | null;
}

export const Loader = ({ text = null, className }: TProps) => {
  return (
    <motion.div 
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{ delay: 0.1 }}
      className={cn('w-full flex flex-col gap-3 items-center justify-center', className)}
    >
      <div className="animate-spin rounded-full min-h-10 min-w-10 max-w-10 max-h-10 border-b-2 border-black"></div>
      {text && <span className="text-gray-400 text-lg font-semibold text-center max-w-3xs">{text}</span>}
    </motion.div>
  )
}