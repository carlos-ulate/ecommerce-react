import { useEffect } from "react"
import { Link, useLocation } from "react-router"
import "./PaymentResult.css"

const PAYMENT_LABELS = {
    cash: "Efectivo",
    onvo: "Tarjeta (ONVO)",
    card: "Tarjeta (ONVO)",
    transfer: "Transferencia",
}

export default function PaymentFailure() {
    const { state } = useLocation()
    const order = state?.order
    const paymentMethod = state?.paymentMethod || order?.paymentMethod
    const total = state?.total ?? order?.total
    const orderId = order?._id || order?.id || sessionStorage.getItem("onvoOrderId")

    useEffect(() => {
        sessionStorage.removeItem("onvoOrderId")
    }, [])

    return (
        <section className="payment-result-page">
            <div className="payment-result-card">
                <div className="payment-result-icon failure">!</div>
                <h1>Pago rechazado</h1>
                <p className="payment-result-message">
                    No se pudo completar el pago. Podes reintentar el cobro desde el historial de tus ordenes.
                </p>

                <div className="payment-result-details">
                    {orderId && (
                        <div className="payment-result-row">
                            <span>Orden</span>
                            <strong>{orderId}</strong>
                        </div>
                    )}
                    {typeof total === "number" && (
                        <div className="payment-result-row">
                            <span>Total</span>
                            <strong>${Number(total).toFixed(2)}</strong>
                        </div>
                    )}
                    {paymentMethod && (
                        <div className="payment-result-row">
                            <span>Metodo de pago</span>
                            <strong>{PAYMENT_LABELS[paymentMethod] || paymentMethod}</strong>
                        </div>
                    )}
                    <div className="payment-result-row">
                        <span>Estado</span>
                        <strong>No procesado</strong>
                    </div>
                </div>

                <div className="payment-result-actions">
                    <Link to="/orders" className="payment-result-btn primary">Ver mis ordenes</Link>
                    <Link to="/products" className="payment-result-btn secondary">Volver a productos</Link>
                </div>
            </div>
        </section>
    )
}
