import React, { createContext, useState } from 'react'
export const authContext = createContext()
function AuthContext({children}) {
  const [loggedIn, setLoggedIn] = useState(false)
  return (
    <authContext.Provider value={{loggedIn, setLoggedIn}}>
      {children}
    </authContext.Provider>
  )
}

export default AuthContext
