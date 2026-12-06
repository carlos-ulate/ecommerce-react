// Vamos a crear nuestro OrderProvider para manejar el estado del carrito de compras y las órdenes.
import { createContext, useEffect, useState } from "react"

const UserContext = createContext()



const UserProvider = ({ children }) => {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    )

    async function login(data) {
        try {

            const response = await axios.post("http://localhost:3000/users/login", data)
            console.log(response.data) // { token, message, user, success}

            //Una vez que recibimos la respuesta del servidor, podemos manejar el token y la informacion del ususario, la podemos almacenar en el localStorage o en un estado global de la aplicacion 
            //guardamos en el LocalStorage el token
            localStorage.setItem("token", response.data.token)

            //guardamos la informacion del usuario en el LocalStorage
            localStorage.setItem("user", JSON.stringify(response.data.user))




        } catch (error) {
            console.error(error)


        }


    }

    async function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setUser(null)
    }

    useEffect(() => {
        window.addEventListener("auth:logout", logout)

        return () => window.removeEventListener("auth:logout", logout)
    }, [])

    // Nuestro provider nos retornará el context con los estados y funciones que maneja el Provider
    return <UserContext.Provider value={{
        user,
        login,
        logout

    }}>
        {children}
    </UserContext.Provider>
}
export { UserProvider, UserContext }