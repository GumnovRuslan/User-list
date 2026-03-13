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
    }, 400),
    [setSearch, setPage]
  )

  useEffect(() => {
    return () => debouncedSearch.cancel()
  }, [debouncedSearch])

  return (
    <label className={cn(
      "flex gap-2 bg-gray-100 px-5 py-1 rounded-full h-11 w-full outline outline-blue-500/0 transition-all duration-100",
      "hover:outline hover:outline-blue-500/30",
      "focus-within:outline focus-within:outline-blue-500/30",
      "sm:w-min"
    )}  
    >
      <div className="w-full h-full text-md">
        <input 
          type="text" 
          className={cn(
            "h-full w-full placeholder:font-medium font-medium placeholder:text-gray-400",
            'sm:w-80'
          )} 
          id='search input' 
          placeholder={placeholder}
          onChange={(e) => debouncedSearch(e.target.value)}
          autoComplete="off"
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