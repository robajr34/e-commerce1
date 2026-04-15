import React from 'react'
import Nav from '../components/layout/Nav'
import Footer from '../components/layout/Footer'

function NotFound() {
  return (
    <>
    <Nav/>
    <div className='page404' style={{width:'100%', height:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
     <h1>Page 404 not found</h1>
    </div>
    <Footer/>
    </>
    
  )
}

export default NotFound
