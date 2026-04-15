import React from 'react'
import {Search} from 'lucide-react'
function SearchBar({inputText, setInputText}) {
  return (
    <div className='search-bar'>
        <Search className='search-icon'/>
        <input 
            type="text" 
            placeholder='Search' 
            value={inputText} 
            onChange={(e)=>setInputText(e.target.value)}/>
    </div>
  )
}
export default SearchBar
