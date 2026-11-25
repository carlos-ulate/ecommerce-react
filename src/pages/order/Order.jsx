import "./Order.css"


function Order({ behavior }) {
    return (
        <div className={`order-container ${behavior}`}>
            <h1>Order</h1>
            <p>Order details will be here </p>
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Products</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><img src="product-image.jpg" alt="Product Image" /></td>
                        <td>Product Name</td>
                        <td>1</td>
                        <td>$19.99</td>
                        <td>$19.99</td>
                    </tr>
                    <tr>
                        <td><img src="product-image.jpg" alt="Product Image" /></td>
                        <td>Product Name</td>
                        <td>2</td>
                        <td>$19.99</td>
                        <td>$39.98</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Order