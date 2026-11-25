import { createContext, useContext, useEffect, useState } from "react"
import { getUsers, loginUser } from "../services/users.services"
import Swal from "sweetalert2"
import { Navigate, useNavigate } from "react-router"



const AuthContext = createContext()

export function AuthProvider({ children }) {
  //Restaurar la sesion desde localStorage al montar
  const navigate = useNavigate()

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })


  async function login(data) {
    try {
      console.log(data)
      const response = await loginUser(data)
      console.log(response)

      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
      setUser(response.data.user)

      navigate("/")

    } catch (error) {
      console.log(error)
      Swal.fire("Error", "ERror en el login", "error")
    }


  }

  function logout() {

    localStorage.removeItem("user")
    localStorage.removeItem("token")
    setUser(null)
    navigate("/login")
  }


  useEffect(() => {


    window.addEventListener("auth:logout", logout)

    return () => window.removeEventListener("auth:logout", logout)
  }, [])


  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isAdmin: user?.role === "Admin",
        login,
        logout,

      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
