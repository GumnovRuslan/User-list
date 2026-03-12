import { getPaginationRange } from "./utils";
import { useUsers } from "@/context/users/hook";
import { ChevronIcon } from "@/components/icons";
import cn from "classnames";

export const Pagination = () => {
  const { page, setPage, total, limit } = useUsers();
  const totalPages = Math.ceil(total / limit);

  const paginationRange = getPaginationRange({
    currentPage: page + 1,
    totalPages,
  });

  const handlePageClick = (p: number) => setPage(p - 1);
  const handlePrev = () => setPage(Math.max(page - 1, 0));
  const handleNext = () => setPage(Math.min(page + 1, totalPages - 1));
  

  if(total <= limit) return null

  return (
    <div className={cn(
      "flex items-center gap-2 backdrop-blur",
      "absolute bottom-0 right-1/2 transform translate-x-1/2 p-2 rounded-2xl",
    )}>
      <PaginationButton onClick={handlePrev} disabled={page === 0} chevron={true}>
        <span className="block w-5 h-5">
          <ChevronIcon/>
        </span>
      </PaginationButton>
      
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

      <PaginationButton onClick={handleNext} disabled={page === totalPages - 1} chevron={true}>
        <span className="block w-5 h-5 rotate-180">
          <ChevronIcon/>
        </span>
      </PaginationButton>
    </div>
  );
};

type TPaginationButton = {
  children: React.ReactNode
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  chevron: boolean
};

function PaginationButton({ children, onClick = () => {}, disabled = false, active = false, chevron }: TPaginationButton) {
  return (
    <button
      type="button"
      className={cn(
        'w-10 h-10 rounded border border-gray-200 shadow flex items-center justify-center disabled:opacity-50 cursor-pointer transition-all hover:scale-105',
        active ? 'bg-blue-600 text-white' : 'bg-white',
        (!active && !chevron) && 'hidden sm:block'
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="">
        {children}
      </span>
    </button>
  );
}