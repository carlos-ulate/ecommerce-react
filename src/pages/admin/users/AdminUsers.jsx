import { useForm } from "react-hook-form";
import "../products/AdminProduct.css"
import "../../products/Products.css"
import Swal from "sweetalert2";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import UsersRow from "../../../components/users-row/UsersRow";
import { NavLink } from "react-router";
import "./AdminUsers.css"
import { createUser, deleteUser, getUsers, updateUser, } from "../../../services/users.services";



export default function AdminUsers() {

    const nameInputRef = useRef(null); // Referencia para el input de nombre del producto

    const [users, setUsers] = useState([]);

    const [editingUsersId, setEditingUsersId] = useState(null);
    const [currentImage, setCurrentImage] = useState(null)

    // Hook de formularios
    const { register, handleSubmit, setValue, reset, trigger, watch, formState: { errors, isValid } } = useForm({ mode: "onChange" });
    const selectedImage = watch("image")

    useEffect(() => {

        obtenerUsuarios();
    }, [])

    useEffect(() => {
        if (editingUsersId) {
            trigger()

        }
    }, [editingUsersId, trigger])
    // Obtener productos desde el backend
    async function obtenerUsuarios() {


        try {
            const data = await getUsers()
            const usuariosObtenidos = Array.isArray(data) ? data : data?.usuarios ?? data?.users ?? []
            setUsers(usuariosObtenidos)


        } catch (error) {

            setUsers([])
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudieron cargar los usuarios"
            })

        }



    }



    //Parcialmente terminado: 
    // ✅ Crear producto y guardar funcionando
    //❌ Actualizar producto
    async function envioFormulario(data) {
        try {

            let formData = new FormData()


            formData.append("name", data.name)
            formData.append("lastName", data.lastName)
            formData.append("email", data.email)
            if (data.role) formData.append("role", data.role.toLowerCase())
            formData.append("address", data.address)
            formData.append("zipCode", data.zipCode)
            if (data.password) formData.append("password", data.password)

            if (data.image?.[0]) {
                formData.append("image", data.image[0])
            }

            if (editingUsersId) {
                //Significa que estamos editando un producto 
                await updateUser(editingUsersId, formData)

                Swal.fire({
                    title: "Usuario acatualiado",
                    text: `El usuario ${data.name} ha sido actualizado exitosamente`,
                    icon: "success"

                })

            } else {

                await createUser(formData)

                Swal.fire({
                    title: "Usuario creado correctamente",
                    text: `El usuario ${data.name} fue creado exitosamente`,
                    icon: "success"

                })
                //Si no tengo valor de editingProductId, significa que estamos creando un nuevo producto
            }

            setEditingUsersId(null)
            setCurrentImage(null); // reiniciar el estado de edicion despues de enviar el formulario.
            reset();

            //Hacer foco nuevamente en el primer campo del formulario despues de enviarlo, 
            //codigo full JS
            // document.querySelector('input[name="name"]').focus();

            //react:

            nameInputRef?.current?.focus();

            obtenerUsuarios()


        } catch (error) {

            console.log(error)
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al cargar el producto"
            })
        }
    }


    async function handleDelete(id) {

        try {
            const result = await Swal.fire({
                icon: "warning",
                title: "Estas seguro?",
                text: "No podras revertir esto.",
                showCancelButton: true,
                confirmButtonText: "Si, Eliminar",
                cancelButtonText: "Cancelar"
            })

            if (!result.isConfirmed) {
                return;

            }

            await deleteUser(id);
            Swal.fire({
                title: "Usuario Elimidado",
                text: `El usuario con id ${id} fue eliminado exitosamente `,
                icon: "success"

            });
            //vuelvo a pedir productos luego de eliminar uno 
            obtenerUsuarios()

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al eliminar el usuario."
            })

        }
    }

    function handleEdit(id) {
        //Cuando obtengamos el Id del producto a editar, vamos a rellenar el formulario con los daatos existentes del producto elegido para  su edicion. 
        //Usaremos el id para buscar el producto correspondiente y rellenar el formulario con sus datos con el metodo find.


        const userEdit = users.find(user => user._id === id)

        if (userEdit) {
            setCurrentImage(userEdit.image || null)
            setValue("name", userEdit.name)
            setValue("lastName", userEdit.lastName)
            setValue("email", userEdit.email)
            setValue("role", userEdit.role)
            setValue("address", userEdit.address)
            setValue("zipCode", userEdit.zipCode)


            // voy a guardar el id del producto que se esta editando en el estado 
            setEditingUsersId(userEdit._id)
        }
    }

    return (
        <>
            <div className="adminEdit">
                <h1>Administrar</h1>
                <ul>
                    <li className="nav-item">
                        <NavLink to="/admin/users" className="nav-link">
                            Users
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/products" className="nav-link">Admin Products</NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/orders" className="nav-link">Orders</NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/categories" className="nav-link">Categories</NavLink>
                    </li>

                </ul>
            </div>
            <div className="admin-container">
                <div className="form-container">

                    <form className="contact-form  registro-form" onSubmit={handleSubmit(envioFormulario)} noValidate>
                        <div>
                            <h2>Agregar Nuevo Usuario</h2>
                        </div>
                        <label htmlFor="avatar">Cargue una Imagen</label>
                        <br />
                        <input

                            type="file"
                            accept="image/*"
                            {...register("image", {
                                required: editingUsersId ? false : "La imagen es obligatoria",
                                validate: {
                                    isImage: (files) => {
                                        if (!files?.length) return true;
                                        return files[0].type.startsWith("image/") || "El archivo debe ser una imagen"
                                    }
                                }
                            })}
                            id="image"


                        />
                        {errors?.avatar && <p className="error">{errors.avatar.message}</p>}
                        <br />
                        <label htmlFor="name">Nombre </label>
                        <br />
                        <input

                            type="text"
                            ref={nameInputRef} // Asignar la referencia al input de nombre
                            id="name"
                            {...register("name", { required: "El nombre del usuario es obligatorio", minLength: { value: 2, message: "El nombre del usuario debe tener al menos 2 caracteres" }, maxLength: { value: 50, message: "El nombre del usuario no puede exceder los 50 caracteres" } }

                            )}

                        />
                        {errors?.name && <p className="error">{errors.name.message}</p>}

                        <br />
                        <label htmlFor="lastName">Apellido </label>
                        <br />
                        <input

                            type="text"


                            {...register("lastName", { required: "El apellido del usuario es obligatorio", minLength: { value: 3, message: "El apellido del usuario debe tener al menos 3 caracteres" }, maxLength: { value: 50, message: "El apellido del usuario no puede exceder los 50 caracteres" } }

                            )}

                        />
                        {errors?.lastName && <p className="error">{errors.lastName.message}</p>}
                        <br />
                        <label htmlFor="email">Correo</label>
                        <br />
                        <input

                            type="text"
                            id="email"
                            {...register("email", {
                                required: " El correo electronico es obligatorio", pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                    message: "Ingresa un correo electrónico válido"
                                }
                            })}


                        />
                        {errors?.email && <p className="error">{errors.email.message}</p>}
                        <br />
                        <label htmlFor="role">Role</label><br></br>
                        <select  {...register("role",)}
                            id="role"
                        >


                            <option value="">Seleccione un Rol</option>
                            <option value="admin">Admin</option>
                            <option value="it">IT</option>
                            <option value="payroll">Finanzas</option>
                            <option value="estudiante">Pasante</option>
                            <option value="invitado">Invitado</option>
                            <option value="client">Cliente</option>

                        </select>
                        <br />
                        <label htmlFor="address">País </label>
                        <br />
                        <input

                            type="text"


                            {...register("address", {
                                required: "La direccion es necesaria", minLength: {
                                    value: 5,
                                    message: "La dirección debe tener al menos 5 caracteres"
                                },
                                maxLength: {
                                    value: 100,
                                    message: "La dirección no puede exceder los 100 caracteres"
                                }
                            }

                            )}

                        />
                        {errors?.address && <p className="error">{errors.address.message}</p>}

                        <br />

                        <label htmlFor="zipCode">Zip Code</label>
                        <br />
                        <input

                            type="text"
                            id="zipCode"
                            {...register("zipCode", {
                                required: "El codigo postal es obligatorio", pattern: {
                                    value: /^[a-zA-Z0-9\s-]{3,10}$/,
                                    message: "Ingresa un código postal válido"
                                }
                            })}
                        />
                        {errors?.zipCode && <p className="error">{errors.zipCode.message}</p>}
                        <br />
                        <label htmlFor="password">Contraseña</label>
                        <br />
                        <input

                            type="password"
                            id="password"
                            {...register("password", {
                                required: editingUsersId ? false : "La contraseña es obligatoria",
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.\-_])[A-Za-z\d@$!%*?&.\-_]{8,}$/,
                                    message: "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial"
                                }
                            })}
                        />
                        {errors?.password && <p className="error">{errors.password.message}</p>}
                        <br />
                        <br />
                        <div className="button-container">
                            <button disabled={!isValid} type="submit" className={`button-contact ${editingUsersId ? "edit-button" : " "} `} >
                                {editingUsersId ? "Actualizar Usuario" : "Agregar Usuario"}
                            </button>

                            {editingUsersId && (
                                <button type="button" onClick={() => {
                                    setEditingUsersId(null);
                                    reset();
                                }} className="cancel-button">

                                    <FontAwesomeIcon icon={faX} />

                                </button>
                            )}
                        </div>
                    </form>


                </div>


                <section>
                    <div className="table-title">
                        <h1>Administrador de Usuarios</h1>
                    </div>
                    <div className="adm-prod">
                        <table className="adm-table">
                            <thead>
                                <tr>
                                    <th>Avatar</th>
                                    <th>Nombre</th>
                                    <th >Apellido</th>
                                    <th>Correo</th>
                                    <th>Rol</th>
                                    <th>País</th>
                                    <th>Fecha de creación</th>
                                    <th>Zip Code</th>
                                    <th>Agregar o eliminar</th>
                                </tr>
                            </thead>
                            <tbody>


                                {

                                    //se puede usar tambien si en el return   products.map((producto) =><ProductRow key={producto.id} prod={producto} />)
                                    users.map((user) => {

                                        return <UsersRow key={user._id}
                                            users={user}
                                            handleEdit={handleEdit}
                                            handleDelete={handleDelete} />
                                    })


                                }



                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </>
    )
}
