import { set, useForm } from "react-hook-form";
import "./AdminProduct.css"
import "../../products/Products.css"
import Swal from "sweetalert2";
import { useEffect, useRef, useState } from "react";
import ProductRow from "../../../components/product-row/ProductRow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../../../services/product.services.jsx"
import { getCategories, createCategory } from "../../../services/category.services.js";



export default function AdminProduct() {

    const nameInputRef = useRef(null); // Referencia para el input de nombre del producto

    const [products, setProducts] = useState([]);

    const [editingProductId, setEditingProductId] = useState(null);
    const [currentImage, setCurrentImage] = useState(null)
    const [categories, setCategories] = useState([])
    const ITEMS_PER_PAGE = 5
    const [currentPage, setCurrentPage] = useState(1)

    // Hook de formularios
    const { register, handleSubmit, setValue, reset, trigger, watch, formState: { errors, isValid } } = useForm({ mode: "onChange" });
    const selectedImage = watch("image")

    useEffect(() => {

        obtenerProductos();
        obtenerCategorias();
    }, [])

    // Obtener productos desde el backend
    async function obtenerProductos() {

        // Realizar una llamada al servidor para obtener los productos
        const products = await getProducts()
        // Una vez obtenidos, actualizar el estado de los productos a travǸs de su funci��n para actualizar setProducts.


        setProducts(products ?? []);
    }

    const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE))
    const safeCurrentPage = Math.min(currentPage, totalPages)
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE
    const paginatedProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE)

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages)
    }, [currentPage, totalPages])

    async function obtenerCategorias() {
        const cats = await getCategories()
        const list = Array.isArray(cats) ? cats : []
        setCategories(list.filter((c) => c.active !== false))
    }



    //Parcialmente terminado: 
    // ✅ Crear producto y guardar funcionando
    //❌ Actualizar producto
    async function envioFormulario(data) {

        let formData = new FormData()

        formData.append("name", data.name)
        formData.append("description", data.description)
        formData.append("price", data.price)
        formData.append("category", data.category)
        formData.append("stock", data.stock)

        if (data.image[0]) {
            formData.append("image", data.image[0])
        }

        try {

            if (editingProductId) {
                //Significa que estamos editando un producto 
                await updateProduct(editingProductId, formData)

                Swal.fire({
                    title: "Producto acatualiado",
                    text: `El producto ${data.name} ha sido actualizado exitosamente`,
                    icon: "success"

                })

            } else {

                await createProduct(formData)

                Swal.fire({
                    title: "Producto Creado",
                    text: `El producto ${data.name} fue creado exitosamente`,
                    icon: "success"

                })
                //Si no tengo valor de editingProductId, significa que estamos creando un nuevo producto
            }

            setEditingProductId(null); // reiniciar el estado de edicion despues de enviar el formulario.
            setCurrentImage(null)
            reset();

            //Hacer foco nuevamente en el primer campo del formulario despues de enviarlo, 
            //codigo full JS
            // document.querySelector('input[name="name"]').focus();

            //react:

            nameInputRef?.current?.focus();

            obtenerProductos()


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

            await deleteProduct(id);
            Swal.fire({
                title: "Producto Elimidado",
                text: `El producto con id ${id} fue eliminado exitosamente `,
                icon: "success"

            });
            //vuelvo a pedir productos luego de eliminar uno 
            obtenerProductos()

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al eliminar el producto."
            })

        }
    }

    function handleEdit(id) {
        //Cuando obtengamos el Id del producto a editar, vamos a rellenar el formulario con los daatos existentes del producto elegido para  su edicion. 
        //Usaremos el id para buscar el producto correspondiente y rellenar el formulario con sus datos con el metodo find.

        const productoEditar = products.find(producto => producto._id === id)



        if (productoEditar) {
            setCurrentImage(productoEditar.image || null)
            setValue("name", productoEditar.name)
            setValue("description", productoEditar.description)
            setValue("category", productoEditar.category?._id ?? productoEditar.category ?? "")
            setValue("price", productoEditar.price)
            // setValue("id", productoEditar._id)
            setValue("stock", productoEditar.stock)
             
            trigger()
            // voy a guardar el id del producto que se esta editando en el estado 
            setEditingProductId(productoEditar._id)


        }

    }


    async function handleCategoryChange(event) {

        if (event.target.value !== "__new__") {
            return
        }

        const { value: name } = await Swal.fire({
            title: "Nueva categoría",
            input: "text",
            inputLabel: "Nombre de la categoría",
            inputValidator: v => !v?.trim() && "Ingrese un nombre",
            showCancelButton: true,
            confirmButtonText: "Crear",
            cancelButtonText: "Cancelar"
        })

        if (!name) {
            setValue("category", "")
            return
        }

        try {

            const nueva = await createCategory({ name: name.trim() })
            await obtenerCategorias()
            setValue("category", nueva._id)

        } catch ( error ) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo crear la categoría"
            })
            setValue("category", "")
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
                        </NavLink></li>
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
                            <h2>Agregar Nuevo Producto</h2>
                        </div>
                        <label htmlFor="name">Nombre del Producto</label>
                        <br />
                        <input

                            type="text"
                            ref={nameInputRef} // Asignar la referencia al input de nombre
                            id="name"
                            {...register("name", { required: "El nombre del producto es obligatorio", minLength: { value: 3, message: "El nombre del producto debe tener al menos 3 caracteres" }, maxLength: { value: 50, message: "El nombre del producto no puede exceder los 50 caracteres" } }

                            )}

                        />
                        {errors?.name && <p className="error">{errors.name.message}</p>}

                        <br />
                        <label htmlFor="description">Descripcion del Producto</label>
                        <br />
                        <textarea id="description"

                            {...register("description", { minLength: { value: 10, message: "La descripción del producto debe tener al menos 10 caracteres" }, maxLength: { value: 1000, message: "La descripción del producto no puede exceder los 1000 caracteres" } })}


                        />
                        {errors?.description && <p className="error">{errors.description.message}</p>}
                        <br />
                        <label htmlFor="price">Precio</label>
                        <br />
                        <input

                            type="number"
                            id="price"
                            {...register("price", { valueAsNumber: true, requiered: " Indique el precio del Producto", min: { value: 0, message: "El precio del producto debe ser mayor a $0" } })}


                        />
                        {errors?.price && <p className="error">{errors.price.message}</p>}
                        <br />
                        <label htmlFor="desc">Categoria</label><br></br>
                        <select id="category" {...register("category", { onChange: handleCategoryChange })}>

                            <option value="">Selecciona una categoria</option>
                            {categories.map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                            <option value={"__new__"}>+ Crear nueva categoría.</option>
                        </select>

                        {/* {errors?.category && <p className="error">{errors.category.message}</p>} */}
                        <br></br>
                        {/* <label htmlFor="createdAt">Fecha de Ingreso</label>
                    <br />
                    <input

                        type="date"
                        id="createdAt"
                        {...register("createdAt" , {valueAsDate: true} )}
                        requeried=""

                    /> */}

                        <br />
                        {/* cargar imagen actual al editar */}
                        {editingProductId && currentImage && !selectedImage?.length

                        }
                        <label htmlFor="image">Cargar Imagen/Producto</label>
                        <br />
                        <input

                            type="file"
                            accept="image/*"
                            {...register("image", {
                                required: editingProductId ? false : "La imagen es obligatoria",
                                validate: {
                                    isImage: (files) => {
                                        if (!files?.length) return true;
                                        return files[0].type.startsWith("image/") || "El archivo debe ser una imagen"
                                    }
                                }
                            })}
                            id="image"


                        />
                        {errors?.image && <p className="error">{errors.image.message}</p>}
                        <br />
                        <label htmlFor="stock">Stock:</label>
                        <br />
                        <input

                            type="number"
                            id="stock"
                            {...register("stock", { valueAsNumber: true, required: "Indique el stock del producto", min: { value: 0, message: "El stock no puede ser negativo" } })}
                        />
                        {errors?.stock && <p className="error">{errors.stock.message}</p>}
                        <br />

                        <br />
                        <br />
                        <div className="button-container">
                            <button disabled={!isValid} type="submit" className={`button-contact ${editingProductId ? "edit-button" : " "} `} >
                                {editingProductId ? "Actualizar Producto" : "Agregar Producto"}
                            </button>

                            {editingProductId && (
                                <button type="button" onClick={() => {
                                    setEditingProductId(null);
                                    setCurrentImage(null);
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
                        <h1>Administrador de Productos</h1>
                    </div>
                    <div className="adm-prod">
                        <table className="adm-table">
                            <thead>
                                <tr>
                                    <th>Foto</th>
                                    <th>Nombre</th>
                                    <th >Descripcion</th>
                                    <th>Fecha de Ingreso</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Agregar o eliminar</th>
                                </tr>
                            </thead>
                            <tbody>


                                {

                                    //se puede usar tambien si en el return   products.map((producto) =><ProductRow key={producto._id} prod={producto} />)
                                    paginatedProducts.map((producto) => {

                                        return <ProductRow key={producto._id}
                                            prod={producto}
                                            handleEdit={handleEdit}
                                            handleDelete={handleDelete} />
                                    })


                                }



                            </tbody>
                        </table>
                        <div className="admin-pagination">
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={safeCurrentPage === 1}
                            >
                                Anterior
                            </button>
                            <span className="admin-pagination-info">Pagina {safeCurrentPage} de {totalPages}</span>
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={safeCurrentPage === totalPages}
                            >
                                Siguiente
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )

}
