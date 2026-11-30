import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import useOrder from "../../context/useOrder"
import "./Order.css"
import { faTrash } from "@fortawesome/free-solid-svg-icons"


function Order({ behavior }) {

    const { order, removeItemFromOrder, total, showCart} = useOrder()

    return (
        <div className={`order-container ${behavior} ${showCart ? "active" : ""} `}>
            <h1>Order</h1>
            <p>Order details will be here </p>
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Products</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>SubTotal</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {order.map(product => (
                        <tr key={product._id}>
                            <td><img src={product.image} alt={product.name} /></td>
                            <td>{product.name}</td>
                            <td>{product.quantity}</td>
                            <td>${product.price.toFixed(2)}</td>
                            <td>${(product.price * product.quantity).toFixed(2)}</td>
                            <td>
                                <button onClick ={() => removeItemFromOrder(product._id)}>
                                    <FontAwesomeIcon icon={faTrash }/>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Order