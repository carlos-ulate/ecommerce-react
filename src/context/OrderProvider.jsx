// Se crea el order privder para manejar el estado del carrito de compras y las ordenes 

import { createContext, useEffect, useState, useRef } from "react"
import Swal from "sweetalert2"
import { createOrder as createOrderRequest } from "../services/order.services.jsx"
import { useAuth } from "./AuthContext.jsx"


const OrderContext = createContext()

const OrderProvider = ({ children }) => {



    // En el provider vamos a manejar el estado del carrito de compras ylas ordenes 
    //  Agregar o quitar elementros del carrito
    const [order, setOrder] = useState([])
    const [total, setTotal] = useState(0)
    const [totalItems, setTotalItems] = useState(0)
    const [showCart, setShowCart] = useState(false)

    //Para borrar el carrito cuando se haga logout
    //obtenemos el usuario y sus datos 
    const { user } = useAuth()
    const userId = user?._id ?? null
    const prevUserIdRef = useRef(userId) // con esto recordamos al usuario anteiror 

    useEffect(() => {
        const prev = prevUserIdRef.current
        if (prev && prev !== userId) {
            setOrder([])
        }
        prevUserIdRef.current = userId
    }, [userId])


    useEffect(() => {
        //con use effect se ejecutava solo una vez al montar el componente
        updateOrderTotal()

    }, [order])

    function toggleCart() {
        setShowCart(!showCart)
    }

    function addItemToOrder(product) {
        // tengo que buscar en el estado order (array) si el producto ya existe o no. En base a estos sabermos si voy a agregar el producto al array o si solo tengo que incrementar su cantidad

        const productExists = order.findIndex(item => item._id === product._id)

        if (productExists >= 0) {
            //  Si el producto ya existe en  el carrito, aumentamos su cantidad 
            const copyOrder = structuredClone(order)

            const producto = copyOrder[productExists]

            if (producto.quantity < producto.stock) {

                producto.quantity += 1
                setOrder(copyOrder)

            } else {
                Swal.fire({
                    Title: "Error",
                    icon: "error",
                    text: "No se puede agregar mas productos, stock insuficiente "
                })
            }

        } else {
            //Si no existe lo agregamos con cantidad 1 

            product.quantity = 1
            setOrder([...order, product])

        }



    }

    //function para quitar un elemento del carrito
    function removeItemFromOrder(productId) {
        //findIndx para buscar el producto y su posicion
        const filteredOrder = order.filter(item => item._id !== productId)
        setOrder(filteredOrder)

        //splice para eliminar el producto del array si lo encontramos 
        // order.splice(1)❌


    }

    function clearOrder() {
        setOrder([])
    }

    function increaseItemQuantity(productId) {
        const copyOrder = structuredClone(order)
        const product = copyOrder.find(item => item._id === productId)
        if (!product) return

        if (product.quantity < product.stock) {
            product.quantity += 1
            setOrder(copyOrder)

        } else {
            Swal.fire({
                icon: "error",
                title: "Stock Insuficiente",
                text: " No hay mas unidades disponibles"
            })
        }
    }

    function decreaseItemQuantity(productId) {
        const copyOrder = structuredClone(order)
        const product = copyOrder.find(item => item._id === productId)
        if (!product) return

        if (product.quantity > 1) {
            product.quantity -= 1
            setOrder(copyOrder)
        }
    }

    function updateOrderTotal() {
        let total = 0
        let totalItems = 0

        for (let product of order) {
            const productTotal = product.price * product.quantity

            const totalItemsProduct = product.quantity

            total += productTotal
            totalItems += totalItemsProduct
        }
        setTotal(total)
        setTotalItems(totalItems)
    }


    async function createOrder(paymentMethod) {
        if (order.length === 0) return

        const orderData = {
            products: order.map(({ _id, name, price, quantity }) => ({
                product: _id, name, price, quantity
            })),
            total,
            paymentMethod,
        };

        try {
            const data = await createOrderRequest(orderData)

            clearOrder()
            setShowCart(false);
            await Swal.fire({
                icon: "success",
                title: "Orden creada",
                text: "Compra realizada exitosamente "
            })
            return data

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error al crear la order",
                text: error.response?.data?.message || "Intente nuevamente "
            })

        }





    }
    //Nuestro provider nos retornara el contexto con los estados y funciones que maneja el provider
    return <OrderContext.Provider value={{ order, addItemToOrder, removeItemFromOrder, total, totalItems, createOrder, showCart, toggleCart, clearOrder, increaseItemQuantity, decreaseItemQuantity }}>
        {children}
    </OrderContext.Provider>

}

export { OrderProvider, OrderContext }