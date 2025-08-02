import React from 'react'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

import { Label } from '@radix-ui/react-dropdown-menu'
const SearchInput = () => {
  return (
    <form action="#">
     <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"/>
      <Input name="search" placeholder="Search..." className="pl-10 w-48 focus-visible:ring-1" />
     </div>
    </form>
    
  )
}

export default SearchInput
