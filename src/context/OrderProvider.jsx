// Se crea el order privder para manejar el estado del carrito de compras y las ordenes 

import { createContext, useEffect, useState } from "react"
import Swal from "sweetalert2"

const OrderContext = createContext()

const OrderProvider = ({ children }) => {
    // En el provider vamos a manejar el estado del carrito de compras ylas ordenes 
    //  Agregar o quitar elementros del carrito
    const [order, setOrder] = useState([])
    const [total, setTotal] = useState(0)
    const [totalItems, setTotalItems] = useState(0)
    const [showCart, setShowCart] = useState(false)

    useEffect(() => {
        //con use effect se ejecutava solo una vez al montar el componente
        updateOrderTotal()

    }, [order])

    function toggleCart(){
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

    // function increaseItemQuantity(productId){
    //     updateOrderTotal()
    // }

    // function decreaseItemQuantity(productId){
    //     updateOrderTotal()
    // }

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


    //Nuestro provider nos retornara el contexto con los estados y funciones que maneja el provider
    return <OrderContext.Provider value={{ order, addItemToOrder, removeItemFromOrder, total, totalItems, showCart, toggleCart }}>
        {children}
    </OrderContext.Provider>

}

export { OrderProvider, OrderContext }