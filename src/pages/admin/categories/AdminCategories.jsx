import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router";
import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../../../services/category.services.js";
import "../products/AdminProduct.css";
import "../../products/Products.css";

export default function AdminCategories() {
    const nameInputRef = useRef(null);
    const [categories, setCategories] = useState([]);
    const [editingCategoryId, setEditingCategoryId] = useState(null);

    const { register, handleSubmit, setValue, reset, trigger, formState: { errors, isValid } } = useForm({
        mode: "onChange",
        defaultValues: { name: "", description: "", active: true }
    });

    useEffect(() => {
        loadCategories();
    }, []);

    async function loadCategories() {
        try {
            const data = await getCategories();
            setCategories(data ?? []);
        } catch (error) {
            setCategories([]);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudieron cargar las categorias",
            });
        }
    }

    async function onSubmit(data) {
        const payload = {
            name: data.name.trim(),
            description: data.description?.trim() || "",
            active: !!data.active,
        };

        try {
            if (editingCategoryId) {
                await updateCategory(editingCategoryId, payload);
                Swal.fire({
                    icon: "success",
                    title: "Categoria actualizada",
                    text: `La categoria ${payload.name} fue actualizada correctamente`,
                });
            } else {
                await createCategory(payload);
                Swal.fire({
                    icon: "success",
                    title: "Categoria creada",
                    text: `La categoria ${payload.name} fue creada correctamente`,
                });
            }

            setEditingCategoryId(null);
            reset({ name: "", description: "", active: true });
            nameInputRef?.current?.focus();
            loadCategories();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo guardar la categoria",
            });
        }
    }

    function handleEdit(category) {
        setEditingCategoryId(category._id);
        setValue("name", category.name || "");
        setValue("description", category.description || "");
        setValue("active", category.active !== false);
        trigger();
    }

    async function handleDelete(category) {
        const result = await Swal.fire({
            icon: "warning",
            title: "Estas seguro?",
            text: `Se eliminara la categoria "${category.name}".`,
            showCancelButton: true,
            confirmButtonText: "Si, eliminar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#F43F5E",
        });

        if (!result.isConfirmed) return;

        try {
            await deleteCategory(category._id);
            Swal.fire({
                icon: "success",
                title: "Categoria eliminada",
                text: "La categoria fue eliminada correctamente",
            });
            if (editingCategoryId === category._id) {
                setEditingCategoryId(null);
                reset({ name: "", description: "", active: true });
            }
            loadCategories();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo eliminar la categoria",
            });
        }
    }

    function handleCancelEdit() {
        setEditingCategoryId(null);
        reset({ name: "", description: "", active: true });
    }

    return (
        <>
            <div className="adminEdit">
                <h1>Administrar</h1>
                <ul>
                    <li className="nav-item">
                        <NavLink to="/admin/users" className="nav-link">Users</NavLink>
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
                    <form className="contact-form registro-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div>
                            <h2>{editingCategoryId ? "Editar Categoria" : "Agregar Nueva Categoria"}</h2>
                        </div>

                        <label htmlFor="name">Nombre de la categoria</label>
                        <br />
                        <input
                            type="text"
                            id="name"
                            ref={nameInputRef}
                            {...register("name", {
                                required: "El nombre de la categoria es obligatorio",
                                minLength: { value: 2, message: "Debe tener al menos 2 caracteres" },
                                maxLength: { value: 50, message: "No puede exceder los 50 caracteres" }
                            })}
                        />
                        {errors?.name && <p className="error">{errors.name.message}</p>}
                        <br />

                        <label htmlFor="description">Descripcion</label>
                        <br />
                        <textarea
                            id="description"
                            {...register("description", {
                                maxLength: { value: 200, message: "No puede exceder los 200 caracteres" }
                            })}
                        />
                        {errors?.description && <p className="error">{errors.description.message}</p>}
                        <br />

                        <label className="category-active-label" htmlFor="active">
                            <input type="checkbox" id="active" {...register("active")} />
                            Categoria activa
                        </label>
                        <br />
                        <br />

                        <div className="button-container">
                            <button disabled={!isValid} type="submit" className={`button-contact ${editingCategoryId ? "edit-button" : ""}`}>
                                {editingCategoryId ? "Actualizar Categoria" : "Agregar Categoria"}
                            </button>

                            {editingCategoryId && (
                                <button type="button" onClick={handleCancelEdit} className="cancel-button" aria-label="Cancelar edicion">
                                    <FontAwesomeIcon icon={faX} />
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <section>
                    <div className="table-title">
                        <h1>Administrador de Categorias</h1>
                    </div>
                    <div className="adm-prod">
                        <table className="adm-table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Descripcion</th>
                                    <th>Activa</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((category) => (
                                    <tr key={category._id}>
                                        <td>{category.name}</td>
                                        <td className="description-container">{category.description || "-"}</td>
                                        <td>{category.active === false ? "No" : "Si"}</td>
                                        <td className="button-container">
                                            <button type="button" className="button-form btn btn-success" onClick={() => handleEdit(category)}>
                                                Editar
                                            </button>
                                            <button type="button" className="button-form btn btn-danger" onClick={() => handleDelete(category)}>
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {categories.length === 0 && (
                                    <tr>
                                        <td colSpan="4">No hay categorias registradas.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </>
    );
}
