import { faEye, faStar } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import "./ProductCard.css"
import { Link } from 'react-router'
import useOrder from '../../context/useOrder'

export default function ProductCard({ product }) {

    const orderContexto = useOrder()

    console.log(orderContexto.order)
    return (
        <div className="card">
            <div className="card-image">
                <img
                    src={product.image}
                    alt={product.name}
                />
                <FontAwesomeIcon className="star-icon" icon={faStar} />

                <Link to={`/product-detail/${product._id}`}
                    className="view-more-btn"
                    aria-label="Ver más"
                >
                    <FontAwesomeIcon icon={faEye} />
                </Link>
            </div>
            <div className="card-content">
                <h3>{product.name}</h3>

                <span className="price">${product.price.toFixed(2)}</span>
                <button className="add-to-cart" onClick= {()=> orderContexto.addItemToOrder(product)}>Agregar al carro</button>
            </div>
        </div>
    )
}
