import { useEffect } from "react"
import { Link, useLocation, useNavigate, useSearchParams } from "react-router"
import useOrderStatus from "./useOrderStatus"
import "./PaymentResult.css"

const PAYMENT_LABELS = {
    cash: "Efectivo",
    onvo: "Tarjeta (ONVO)",
    card: "Tarjeta (ONVO)",
    transfer: "Transferencia",
}

const PAYMENT_STATUS_LABELS = {
    paid: "Pagado",
    pending: "Confirmando pago",
    failed: "Rechazado",
    refunded: "Reembolsado",
}

export default function PaymentSuccess() {
    const { state } = useLocation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const initialOrder = state?.order
    const orderId =
        searchParams.get("orderId") ||
        initialOrder?._id ||
        initialOrder?.id ||
        sessionStorage.getItem("onvoOrderId")

    const { order, checking } = useOrderStatus(initialOrder, orderId)

    const paymentMethod = state?.paymentMethod || order?.paymentMethod
    const total = state?.total ?? order?.total
    const resolvedId = order?._id || order?.id || orderId
    const paymentStatus = order?.paymentStatus || "paid"

    useEffect(() => {
        if (!order) return

        const nextState = { order, total, paymentMethod }

        if (order.paymentStatus === "failed") {
            navigate("/payment/failure", { replace: true, state: nextState })
        }

        if (order.paymentStatus === "pending") {
            navigate("/payment/pending", { replace: true, state: nextState })
        }
    }, [order, total, paymentMethod, navigate])

    return (
        <section className="payment-result-page">
            <div className="payment-result-card">
                <div className="payment-result-icon success">OK</div>
                <h1>Pago exitoso</h1>
                <p className="payment-result-message">
                    {checking && paymentStatus === "pending"
                        ? "Estamos confirmando tu pago con la pasarela, esto puede tardar unos segundos."
                        : "Tu orden fue creada correctamente. Podes ver el estado de tu compra en el historial de ordenes."}
                </p>

                <div className="payment-result-details">
                    {resolvedId && (
                        <div className="payment-result-row">
                            <span>Orden</span>
                            <strong>{resolvedId}</strong>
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
                        <strong>{PAYMENT_STATUS_LABELS[paymentStatus] || "Pagado"}</strong>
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
