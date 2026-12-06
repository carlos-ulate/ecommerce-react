import { Link, useLocation } from "react-router"
import "./PaymentResult.css"

const PAYMENT_LABELS = {
    cash: "Efectivo",
    card: "Tarjeta",
    transfer: "Transferencia",
}

export default function PaymentFailure() {
    const { state } = useLocation()
    const paymentMethod = state?.paymentMethod
    const total = state?.total

    return (
        <section className="payment-result-page">
            <div className="payment-result-card">
                <div className="payment-result-icon failure">!</div>
                <h1>Pago rechazado</h1>
                <p className="payment-result-message">
                    No se pudo completar la compra. Tu carrito se mantuvo para que puedas intentarlo nuevamente.
                </p>

                <div className="payment-result-details">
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
                    <Link to="/checkout" className="payment-result-btn primary">Intentar nuevamente</Link>
                    <Link to="/products" className="payment-result-btn secondary">Volver a productos</Link>
                </div>
            </div>
        </section>
    )
}
