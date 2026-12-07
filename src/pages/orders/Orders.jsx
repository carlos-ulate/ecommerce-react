import { useEffect, useState } from "react"
import Swal from "sweetalert2"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTrash } from "@fortawesome/free-solid-svg-icons"
import { useAuth } from "../../context/AuthContext"
import { getOrders, updateOrderStatus, deleteOrder } from "../../services/order.services"
import { NavLink, useLocation, useNavigate } from "react-router"
import "./Orders.css"

const STATUS_OPTIONS = [
    { value: "pending", label: "Pendiente" },
    { value: "inprogress", label: "En proceso" },
    { value: "completed", label: "Completada" },
    { value: "shipped", label: "Enviado" },
    { value: "delivered", label: "Entregado" },
    { value: "cancelled", label: "Cancelado" },
]

const PAYMENT_LABELS = {
    cash: "Efectivo",
    onvo: "Tarjeta (ONVO)",
    card: "Tarjeta (ONVO)",
    transfer: "Transferencia",
}

function formatDate(value) {
    if (!value) return "-"
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "-"
    return date.toLocaleDateString("es-CR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    })
}

function getOrderTotal(order) {
    if (typeof order.total === "number") return order.total
    if (!Array.isArray(order.products)) return 0
    return order.products.reduce((acc, item) => {
        const price = Number(item.price ?? item.product?.price ?? 0)
        const quantity = Number(item.quantity ?? 0)
        return acc + price * quantity
    }, 0)
}

function getProductsSummary(order) {
    if (!Array.isArray(order.products) || order.products.length === 0) return "-"
    return order.products
        .map((item) => {
            const name = item.name ?? item.product?.name ?? "Producto"
            const quantity = Number(item.quantity ?? 0)
            return `${name} x${quantity}`
        })
        .join(", ")
}

function getStatusLabel(status) {
    const found = STATUS_OPTIONS.find((option) => option.value === status)
    return found ? found.label : (status || "Pendiente")
}

export default function Orders() {
    const { isLoggedIn, isAdmin, user } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const isAdminView = isAdmin && location.pathname.startsWith("/admin")
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [updatingId, setUpdatingId] = useState(null)

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/login")
            return
        }

        async function loadOrders() {
            try {
                setLoading(true)
                const data = await getOrders()
                const list = Array.isArray(data) ? data : []
                const userId = user?._id 

                const visibleOrders = isAdmin
                    ? list
                    : list.filter((order) => {
                        const orderUser = order.user._id 
                        if (!userId || !orderUser) return true
                        return String(orderUser) === String(userId)
                    })

                setOrders(visibleOrders)
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: error.response?.data?.message || "No se pudieron cargar las ordenes",
                })
                setOrders([])
            } finally {
                setLoading(false)
            }
        }

        loadOrders()
    }, [isLoggedIn, isAdmin, user, navigate])

    async function handleStatusChange(orderId, status) {
        if (!isAdmin) return
        try {
            setUpdatingId(orderId)
            await updateOrderStatus(orderId, status)
            setOrders((prev) =>
                prev.map((order) =>
                    (order._id || order.id) === orderId ? { ...order, status } : order
                )
            )
            Swal.fire({
                icon: "success",
                title: "Estado actualizado",
                text: "El estado de la orden fue actualizado correctamente",
                timer: 1500,
                showConfirmButton: false,
            })
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo actualizar el estado",
            })
        } finally {
            setUpdatingId(null)
        }
    }

    async function handleDeleteOrder(orderId) {
        if (!isAdmin) return

        const result = await Swal.fire({
            title: "Eliminar orden?",
            text: "Esta accion eliminara la compra del historial.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Si, eliminar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#F43F5E",
        })

        if (!result.isConfirmed) return

        try {
            setUpdatingId(orderId)
            await deleteOrder(orderId)
            setOrders((prev) => prev.filter((order) => (order._id || order.id) !== orderId))
            Swal.fire({
                icon: "success",
                title: "Orden eliminada",
                text: "La compra fue eliminada del historial",
                timer: 1500,
                showConfirmButton: false,
            })
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo eliminar la orden",
            })
        } finally {
            setUpdatingId(null)
        }
    }

    if (!isLoggedIn) return null

    return (
        <section className="orders-page">
            {isAdminView && (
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
            )}
            <div className="table-title">
                <h1>{isAdminView ? "Administrador de Ordenes" : "Mis Ordenes"}</h1>
                <p className="orders-subtitle">
                    {isAdminView
                        ? "Historial de compras y gestion del estado de las ordenes."
                        : "Historial de compras y estado actual de tus ordenes."}
                </p>
            </div>

            <div className="adm-prod orders-table-wrap">
                {loading ? (
                    <p className="orders-message">Cargando ordenes...</p>
                ) : orders.length === 0 ? (
                    <p className="orders-message">No tienes ordenes registradas.</p>
                ) : (
                    <table className={`adm-table orders-table ${isAdmin ? "orders-table-admin" : ""}`}>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Productos</th>
                                <th>Total</th>
                                <th>Metodo de pago</th>
                                <th>Estado</th>
                                {isAdmin && <th>Actualizar estado</th>}
                                {isAdmin && <th>Acciones</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => {
                                const orderId = order._id || order.id
                                const status = order.status || "pending"
                                const hasKnownStatus = STATUS_OPTIONS.some((option) => option.value === status)

                                return (
                                    <tr key={orderId}>
                                        <td>{formatDate(order.createdAt || order.date)}</td>
                                        <td className="orders-products-cell">{getProductsSummary(order)}</td>
                                        <td>${getOrderTotal(order).toFixed(2)}</td>
                                        <td>{PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod || "-"}</td>
                                        <td>
                                            <span className={`order-status status-${status}`}>
                                                {getStatusLabel(status)}
                                            </span>
                                        </td>
                                        {isAdmin && (
                                            <td>
                                                <select
                                                    className="order-status-select"
                                                    value={status}
                                                    disabled={updatingId === orderId}
                                                    onChange={(e) => handleStatusChange(orderId, e.target.value)}
                                                >
                                                    {!hasKnownStatus && (
                                                        <option value={status}>{getStatusLabel(status)}</option>
                                                    )}
                                                    {STATUS_OPTIONS.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>
                                        )}
                                        {isAdmin && (
                                            <td className="orders-actions-cell">
                                                <button
                                                    type="button"
                                                    className="order-delete-btn"
                                                    onClick={() => handleDeleteOrder(orderId)}
                                                    disabled={updatingId === orderId}
                                                    aria-label="Eliminar orden"
                                                    title="Eliminar orden"
                                                >
                                                    <FontAwesomeIcon icon={faTrash} />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </section>
    )
}

