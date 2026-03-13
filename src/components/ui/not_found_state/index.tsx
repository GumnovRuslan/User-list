import cn from "classnames";
import { motion } from "motion/react";

type TProps = {
  text: string;
  className?: string
}

export const NotFoundState = ({text, className}: TProps) => {
  return (
    <motion.div 
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      className={cn("flex items-center justify-center", className)}
    >
      <span className="font-semibold text-xl text-gray-400">
        {text}
      </span>
    </motion.div>
  )
}