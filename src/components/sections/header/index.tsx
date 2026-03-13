import cn from "classnames"
import { SearchInput } from "../../ui/search_input"

export const Header = () => {
  return (
    <header className={cn(
      'w-full px-3 py-5 shadow',
      'md:px-8',
      'xl:px-10',
    )}>
      <div className="flex gap-2 md:gap-5 items-center">
        <img src="/image/logo.png" alt="Logo" className="w-10 h-10 md:w-13 md:h-13 border border-gray-300 rounded-full shadow-md" />
        <SearchInput placeholder="Search..."/>
      </div>
    </header>
  )
}