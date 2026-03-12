import { SearchIcon } from "../../icons"
import debounce from "es-toolkit/compat/debounce"
import { useEffect, useMemo } from "react"
import { useUsers } from "@/context/users/hook"
import cn from "classnames"

type TProps = {
  placeholder?: string
}

export const SearchInput = ({placeholder = ''}: TProps) => {
  const { setSearch, setPage } = useUsers()

  const debouncedSearch = useMemo(() =>
    debounce((value: string) => {
      setPage(0)
      setSearch(value)
    }, 350),
    [setSearch, setPage]
  )

  useEffect(() => {
    return () => debouncedSearch.cancel()
  }, [debouncedSearch])

  return (
    <label className={cn(
      "flex gap-2 bg-gray-100  px-5 py-1 rounded-full h-12.5",
      "md:w-min",

      )}>
      <div className="w-full h-full text-lg">
        <input 
          type="text" 
          className={cn(
            "h-full placeholder:font-semibold placeholder:text-gray-400",
            'md:w-87.5'
          )} 
          id='search input' 
          placeholder={placeholder}
          onChange={(e) => debouncedSearch(e.target.value)}
        />
      </div>
        
        
        <button className="cursor-pointer p-2">
          <span className="block h-5 w-5">
            <SearchIcon/>
          </span>
        </button>
    </label>
  )
}