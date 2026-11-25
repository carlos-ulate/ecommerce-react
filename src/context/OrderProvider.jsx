// Se crea el order privder para manejar el estado del carrito de compras y las ordenes 

import { createContext, useState } from "react"

const OrderContext = createContext()

const OrderProvider = ({ children }) => {
    // En el provider vamos a manejar el estado del carrito de compras ylas ordenes 
    //  Agregar o quitar elementros del carrito
    const [order, setOrder] = useState([])

    function addItemToOrder(product) {

        // const newOrder = [...order]
        // newOrder.push(product)
        // setOrder(newOrder)

        //se agrega el producto al carrito de compras y se actualiza el estado del carrito de compras 
        setOrder([...order, product])

    }


    //Nuestro provider nos retornara el contexto con los estados y funciones que maneja el provider
    return <OrderContext.Provider value={{ order, addItemToOrder }}>
        {children}
    </OrderContext.Provider>


}

export { OrderProvider, OrderContext }