import { useEffect, useState } from "react"
import { getOrderById } from "../../services/order.services"

const MAX_ATTEMPTS = 5
const RETRY_DELAY = 2500

export default function useOrderStatus(initialOrder, orderId) {
    const [order, setOrder] = useState(initialOrder ?? null)
    const [checking, setChecking] = useState(false)

    useEffect(() => {
        if (!orderId) return

        let active = true
        let attempts = 0
        let timer

        async function check() {
            try {
                setChecking(true)
                const data = await getOrderById(orderId)
                if (!active) return
                setOrder(data)

                if (data?.paymentStatus === "pending" && attempts < MAX_ATTEMPTS) {
                    attempts += 1
                    timer = setTimeout(check, RETRY_DELAY)
                    return
                }

                // Solo limpiamos el id cuando el pago llega a un estado final
                if (data?.paymentStatus && data.paymentStatus !== "pending") {
                    sessionStorage.removeItem("onvoOrderId")
                }
            } catch {
                // El backend aun no responde o la orden no existe: usamos los datos locales
            } finally {
                if (active) setChecking(false)
            }
        }

        check()

        return () => {
            active = false
            clearTimeout(timer)
        }
    }, [orderId])

    return { order, checking }
}
