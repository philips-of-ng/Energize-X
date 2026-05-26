import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState({ name: 'Philips ' })
  const [loading, setLoading] = useState(false)

  const logout = () => {

  }

  const login = () => {

    


  }


  return (
    <AuthContext.Provider value={{ user, loading, logout  }}>

      { children }

    </AuthContext.Provider>
  )


}


export const useAuth = () => {
  return useContext(AuthContext)
}
