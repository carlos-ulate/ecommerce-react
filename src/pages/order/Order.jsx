import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import useOrder from "../../context/useOrder"
import "./Order.css"
import { faTrash } from "@fortawesome/free-solid-svg-icons"
import Swal from "sweetalert2"
import { useAuth } from "../../context/AuthContext.jsx"
import { useNavigate } from "react-router"




function Order({ behavior }) {
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate()


    const { order, removeItemFromOrder, clearOrder, total, showCart, toggleCart, decreaseItemQuantity, increaseItemQuantity } = useOrder()



    const handleClearOrder = async () => {
        if (order.length === 0) return
        const result = await Swal.fire({
            title: "Vaciar carrito?",
            text: "Desea eliminar todos los productos del pedido?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Si, vaciar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#F43F5E"
        })
        if (result.isConfirmed) clearOrder()
    }


    const handleCreateOrder = async () => {
        if (order.length === 0) return

        if (!isLoggedIn) {
            const response = await Swal.fire({
                icon: "warning",
                title: "Inicia Sesion",
                text: "Debes iniciar sesion para realizar la compra",
                showCancelButton: true,
                confirmButtonText: "Ir a inicio de sesion",
                cancelButtonText: "Cancelar",
            })
            if (response.isConfirmed) {
                navigate('/login')
            } else {

                navigate('/')
            }
            return
        }

        toggleCart()
        navigate('/checkout')
    }

    return (
        <div className={`order-container ${behavior} ${showCart ? "active" : ""} `}>
            <div className="order-header">
                <h1 className="order-title">Carrito</h1>
                <button
                    type="button"
                    className="close-button"
                    onClick={toggleCart}
                    aria-label="Cerrar carrito"
                >
                    X
                </button>
            </div>

            <div className="order-body">
                {order.length === 0 ? (
                    <p className="order-empty">Tu carrito esta vacio</p>
                ) : (
                    <table>
                        <thead className="order-table-head">
                            <tr>
                                <th></th>
                                <th>Producto</th>
                                <th>Cantidad</th>
                                <th>SubTotal</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.map(product => (
                                <tr key={product._id}>
                                    <td><img className="order-thumb" src={product.image} alt={product.name} /></td>
                                    <td>{product.name}</td>
                                    <td><div className="quantity-control">
                                        <button
                                            type="button"
                                            className="qty-btn"
                                            onClick={() => decreaseItemQuantity(product._id)}
                                            disabled={product.quantity <= 1}>
                                            -
                                        </button>
                                        <span className=" qty-value">{product.quantity}</span>
                                        <button type="button"
                                            className="qty-btn"
                                            onClick={() => increaseItemQuantity(product._id)}
                                        >+</button>
                                    </div></td>
                                    <td>${(product.price * product.quantity).toFixed(2)}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="order-remove"
                                            onClick={() => removeItemFromOrder(product._id)}
                                            aria-label={`Eliminar ${product.name}`}
                                        >
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="order-footer">
                <div className="order-total">
                    <span>Total</span>
                    <strong>${total.toFixed(2)}</strong>
                </div>
                <div className="botones-compra">
                    <button className="delete-button" type="button" onClick={handleClearOrder} disabled={order.length === 0} >
                        Eliminar
                    </button>
                    <button className="buy-button" type="button" onClick={handleCreateOrder} disabled={order.length === 0}>
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Order
