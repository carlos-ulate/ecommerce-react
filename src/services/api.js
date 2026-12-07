import axios from "axios"

const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/+$/, "")
const BASE_URL = RAW_BASE_URL.endsWith("/api") ? RAW_BASE_URL : `${RAW_BASE_URL}/api`

const api = axios.create({

    baseURL: BASE_URL

})

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token")

    if (token) {

        config.headers.Authorization = token

    }

    return config

})

api.interceptors.response.use(response =>
    response,
    error => {

        if (error.response?.status === 401) {
            window.dispatchEvent(new Event("auth:logout"))
        }
        return Promise.reject(error)
    })

export default api;