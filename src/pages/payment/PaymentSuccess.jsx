import { Link, useLocation } from "react-router"
import "./PaymentResult.css"

const PAYMENT_LABELS = {
    cash: "Efectivo",
    card: "Tarjeta",
    transfer: "Transferencia",
}

export default function PaymentSuccess() {
    const { state } = useLocation()
    const order = state?.order
    const paymentMethod = state?.paymentMethod || order?.paymentMethod
    const total = state?.total ?? order?.total
    const orderId = order?._id || order?.id

    return (
        <section className="payment-result-page">
            <div className="payment-result-card">
                <div className="payment-result-icon success">OK</div>
                <h1>Pago exitoso</h1>
                <p className="payment-result-message">
                    Tu orden fue creada correctamente. Podes ver el estado de tu compra en el historial de ordenes.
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
                        <strong>Confirmada</strong>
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
