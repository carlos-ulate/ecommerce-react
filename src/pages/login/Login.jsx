import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router"

import { useAuth } from "../../context/AuthContext"
import "./Login.css"
import "../../layout/header/Header.css"
import { useForm } from "react-hook-form"
import { loginUser } from "../../services/users.services"

export default function Login() {

  const { login } = useAuth()

  // const { login } = useAuth();
  const navigate = useNavigate();
  //  const [email, setEmail] = useState("");
  //  const [password, setPassword] = useState("")
  const { handleSubmit, register } = useForm()

  //   async function login(data) {
  //   console.log(data)
  // await loginUser(data)

  //     await loginContext(data)

  // }


  return (
    <>



      <nav className="navbar navbar-expand-lg   ">
        <NavLink to="/" className="nav-link">
          Inicio
        </NavLink>

      </nav>

      <div className="login-modal">
        <div className="login-box">
          <span className="close" id="closeBtn">&times;</span>

          <h2>Login</h2>

          <form onSubmit={handleSubmit(login)}>
            <input type="email" placeholder="Email@example.com" {...register("email")}
              // value={email}
            // onChange={(event) => setEmail(event.target.value)} 
            />
            <input type="password" placeholder="Password"   {...register("password")}
              // value={password}
            // onChange={(event) => setPassword(event.target.value)}
            />

            <div className="row">
              <label>
                <input type="checkbox" />
                Recuerdame
              </label>
              <Link to="#" className="forgot">Olvide mi contraseña</Link>

            </div>
            <button type="submit" className="login-btn">Iniciar Sesión</button>
          </form>
          <p className="register">No tengo una cuenta <span>Crear Cuenta</span></p>
        </div>

      </div>
    </>
  )
}
