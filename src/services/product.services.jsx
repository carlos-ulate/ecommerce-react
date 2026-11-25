import api from "../services/api.js"

//!const URL_BASE = "http://localhost:3000"  ya no se ocupa

export async function getProducts() {
    const response = await api.get(`/products`)
    console.log(response.data)
    const productos = response.data.productos
    return productos
}

export async function getProductById(id) {
    const response = await api.get(`/products/${id}`);

    const producto = response.data.productos;
    return producto;
}