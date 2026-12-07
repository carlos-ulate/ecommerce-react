import api from "./api";

export async function createOrder(orderData) {

    const response = await api.post("/orders", orderData)
    return response.data

}

export async function getOrders() {
    const response = await api.get("/orders")
    const data = response.data
    return Array.isArray(data) ? data : data?.orders ?? data?.data ?? []
}

export async function getOrderById(id) {
    const response = await api.get(`/orders/${id}`)
    const data = response.data
    return data?.order ?? data
}

export async function createCheckoutSession(id) {
    const response = await api.post(`/orders/${id}/pay`)
    return response.data
}

export async function updateOrderStatus(id, status) {
    const response = await api.patch(`/orders/${id}/status`, { status })
    return response.data
}

export async function deleteOrder(id) {
    const response = await api.delete(`/orders/${id}`)
    return response.data
}