import cn from "classnames"
import { SearchInput } from "../../ui/input"

export const Header = () => {
  return (
    <header className={cn(
      'w-full px-3 py-5 shadow',
      'md:px-8',
      'xl:px-10',
    )}>
      <div className="">
        <SearchInput placeholder="Search..."/>
      </div>
    </header>
  )
}