import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import Swal from "sweetalert2"
import useOrder from "../../context/useOrder"
import { useAuth } from "../../context/AuthContext"
import "./Payment.css"

const PAYMENT_METHODS = [
    { value: "cash", label: "Efectivo" },
    { value: "card", label: "Tarjeta" },
    { value: "transfer", label: "Transferencia" },
]

export default function Payment() {
    const { order, total, createOrder } = useOrder()
    const { isLoggedIn } = useAuth()
    const navigate = useNavigate()
    const [paymentMethod, setPaymentMethod] = useState("")
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/login")
        }
    }, [isLoggedIn, navigate])

    useEffect(() => {
        if (isLoggedIn && order.length === 0) {
            navigate("/products")
        }
    }, [isLoggedIn, order.length, navigate])

    const handleCancel = () => {
        navigate(-1)
    }

    const handleBuy = async () => {
        if (order.length === 0 || !paymentMethod || submitting) return

        const result = await Swal.fire({
            title: "Confirmar compra",
            text: `Total a pagar: $${total.toFixed(2)}`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Si, comprar",
            cancelButtonText: "Cancelar",
        })

        if (!result.isConfirmed) return

        setSubmitting(true)
        const data = await createOrder(paymentMethod)
        setSubmitting(false)

        if (data) {
            navigate("/products")
        }
    }

    if (!isLoggedIn || order.length === 0) return null

    return (
        <section className="payment-page">
            <div className="payment-header">
                <h1>Confirmar pago</h1>
                <p>Revisa los productos de tu carrito, el monto total y elige el metodo de pago.</p>
            </div>

            <div className="payment-layout">
                <div className="payment-card">
                    <h2 className="payment-section-title">Resumen del pedido</h2>
                    <div className="payment-items">
                        {order.map(product => (
                            <div className="payment-item" key={product._id}>
                                <img className="payment-item-image" src={product.image} alt={product.name} />
                                <div className="payment-item-info">
                                    <h3>{product.name}</h3>
                                    <p className="payment-item-meta">
                                        Precio unitario: ${Number(product.price).toFixed(2)}
                                    </p>
                                    <p className="payment-item-meta">Cantidad: {product.quantity}</p>
                                </div>
                                <div className="payment-item-subtotal">
                                    <span>Subtotal</span>
                                    <strong>${(product.price * product.quantity).toFixed(2)}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="payment-card payment-summary">
                    <h2 className="payment-section-title">Pago</h2>

                    <div className="payment-total-box">
                        <span>Monto total</span>
                        <strong className="payment-total-amount">${total.toFixed(2)}</strong>
                    </div>

                    <div className="payment-methods">
                        <p className="payment-methods-title">Metodo de pago</p>
                        {PAYMENT_METHODS.map(method => (
                            <label
                                key={method.value}
                                className={`payment-method-option ${paymentMethod === method.value ? "selected" : ""}`}
                            >
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value={method.value}
                                    checked={paymentMethod === method.value}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="payment-method-label">{method.label}</span>
                                <span className="payment-method-value">{method.value}</span>
                            </label>
                        ))}
                    </div>

                    <p className="payment-note">
                        Al confirmar, se creara la orden con el total del carrito para su verificacion.
                    </p>

                    <div className="payment-actions">
                        <button type="button" className="payment-btn payment-btn-cancel" onClick={handleCancel} disabled={submitting}>
                            Cancelar
                        </button>
                        <button
                            type="button"
                            className="payment-btn payment-btn-buy"
                            onClick={handleBuy}
                            disabled={!paymentMethod || submitting || order.length === 0}
                        >
                            {submitting ? "Procesando..." : "Comprar"}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
