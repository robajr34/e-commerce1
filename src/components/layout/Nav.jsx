import React , {use, useEffect, useState} from 'react'
import './Nav.css'
import { ShoppingCart, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import SearchBar from '../common/SearchBar'
import { logo } from '../../assets/images/images'
import changeTheme from '../../hooks/useTheme'
import { useTheme } from '../../context/ThemeContext'
import { useCart } from '../../context/CartContext'

function Nav() {
   const [inputText, setInputText] = useState('')
   const {theme, setTheme} = useTheme()
   const {state} = useCart()
   useEffect(()=>{
    document.body.className = theme;
   }, [theme])
  return (
    <header>
      <div className="logo-div">
        <span className='logo-span'>ElectroMart</span>
      </div>
      <div className="navs">
        <span><Link to='/' className='link'>Home</Link></span>
        <span><Link to='/products' className='link'>Products</Link></span>
      </div>
      <div className="search-div">
        <SearchBar 
            inputText={inputText} 
            setInputText={setInputText}/>
      </div>
      <div className="cart-profile-div">
        <button className='toggle-mode' onClick={()=> changeTheme(theme, setTheme)}>Change Mode</button>
        <Link to='/cart' className='link'>
          <button className='shopping-cart-btn btn'><ShoppingCart/> <span>{state.items.quantity ? state.items.quantity: 0 }</span></button>
        </Link>
        <button className='profile-btn btn'><User/></button>
      </div>
    </header>
  )
}

export default Nav
