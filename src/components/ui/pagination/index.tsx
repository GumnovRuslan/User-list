import { useUsers } from "@/context/users/hook";
import { ChevronIcon } from "@/components/icons";
import cn from "classnames";
import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import { getPaginationRange } from "@/utils/pagination_range";

export const Pagination = () => {
  const { page, setPage, total, limit } = useUsers();
  const totalPages = Math.ceil(total / limit);

  const paginationRange = useMemo(
    () => getPaginationRange({ currentPage: page + 1, totalPages }),
    [page, totalPages]
  )

  const handlePageClick = (p: number) => setPage(p - 1);
  const handlePrev = () => setPage(Math.max(page - 1, 0));
  const handleNext = () => setPage(Math.min(page + 1, totalPages - 1));
  
  return (
    <motion.div 
      initial={{scale: 0.9, opacity: 0}}
      animate={{scale: 1, opacity: 1}}
      exit={{scale: 0.9, opacity: 0}}
      className={cn(
      "flex items-center gap-2 backdrop-blur",
      "absolute bottom-0 right-1/2 transform translate-x-1/2 p-3 rounded-2xl",
    )}>
      <PaginationButton onClick={handlePrev} disabled={page === 0} chevron={true}>
        <span className="block w-5 h-5">
          <ChevronIcon/>
        </span>
      </PaginationButton>

      <AnimatePresence>
      
      {paginationRange.map((item, i) =>
        typeof item === 'string' ? (
          <span key={i} className="w-10 text-center hidden sm:block">{item}</span>
        ) : (
          <PaginationButton
            key={i}
            chevron={false}
            onClick={typeof item == 'number' 
              ? () => handlePageClick(item) 
              : () => {}
            }
            active={item === page + 1}
          >
            {item}
          </PaginationButton>
        )
      )}
      </AnimatePresence>

      <PaginationButton onClick={handleNext} disabled={page === totalPages - 1} chevron={true}>
        <span className="block w-5 h-5 rotate-180">
          <ChevronIcon/>
        </span>
      </PaginationButton>
    </motion.div>
  );
};

type TPaginationButton = {
  children: React.ReactNode
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  chevron: boolean
};

function PaginationButton({ 
  children, onClick = () => {}, 
  disabled = false, 
  active = false, 
  chevron 
}: TPaginationButton) {
  return (
    <motion.button
      initial={{scale: 0.9}}
      animate={{scale: 1}}
      exit={{scale: 0.9}}
      whileHover={{scale: 1.1}}
      type="button"
      className={cn(
        'w-10 h-10 rounded border border-gray-200 shadow flex items-center justify-center disabled:opacity-40 cursor-pointer',
        active ? 'bg-blue-600 text-white' : 'bg-white',
        (!active && !chevron) && 'hidden sm:block',
        (disabled || active) && 'pointer-events-none'
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}