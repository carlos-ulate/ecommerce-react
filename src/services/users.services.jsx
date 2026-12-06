import api from "../services/api.js"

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

export async function updateUser(id, user){
    const response = await api.put(`/users/${id}`, user)
    return response.data
}
 

export async function deleteUser(id){
    const response = await api.delete(`/users/${id}`)
    return response.data
}

