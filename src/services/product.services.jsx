import api from "./api.js"

//!const URL_BASE = "http://localhost:3000"  ya no se ocupa

export async function getProducts() {
    const response = await api.get(`/products`)
    
    const products = response.data.productos

    return products
   
}

export async function getProductById(id) {
    const response = await api.get(`/products/${id}`);

    const products = response.data.product;
    return products;
}

export async function createProduct(product) {
    const response = await api.post('/products', product)
    const products = response.data.products
    return products
}

export async function updateProduct(id, updatedProduct) {
    const response = await api.put(`/products/${id}`, updatedProduct)
    const products = response.data.products
    return products

}

export async function deleteProduct(id) {
    const response = await api.delete(`/products/${id}`)
    return response.data
}

