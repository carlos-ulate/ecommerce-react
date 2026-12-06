import { Link, useLocation } from "react-router"
import "./PaymentResult.css"

const PAYMENT_LABELS = {
    cash: "Efectivo",
    card: "Tarjeta",
    transfer: "Transferencia",
}

export default function PaymentPending() {
    const { state } = useLocation()
    const order = state?.order
    const paymentMethod = state?.paymentMethod || order?.paymentMethod
    const total = state?.total ?? order?.total
    const orderId = order?._id || order?.id

    return (
        <section className="payment-result-page">
            <div className="payment-result-card">
                <div className="payment-result-icon pending">...</div>
                <h1>Pago pendiente</h1>
                <p className="payment-result-message">
                    Tu orden fue registrada y quedo pendiente de confirmacion. Cuando el pago se acredite, el estado se actualizara.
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
                        <strong>Pendiente</strong>
                    </div>
                </div>

                <div className="payment-result-actions">
                    <Link to="/orders" className="payment-result-btn primary">Ver mis ordenes</Link>
                    <Link to="/products" className="payment-result-btn secondary">Seguir comprando</Link>
                </div>
            </div>
        </section>
    )
}
