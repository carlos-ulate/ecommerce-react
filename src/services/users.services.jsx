import api from "../services/api.js"

const URL_BASE = "http://localhost:3000"

export async function getUsers(){
    const response = await  api.get(`/users`)

 const productos = response.data
 return productos
}

export async function getUsersById(id){
    const response = await api.get(`/users/${id}`);

    const producto = response.data;
    return producto;
}

export async function createUser(user) {
    const response = await api.post(`/users`,  user)
    return response.data
    
}

export async function loginUser(data) {
    const response = await api.post(`/users/login`, data)
    console.log(response)
    return response
}