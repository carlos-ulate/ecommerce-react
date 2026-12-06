import { useParams } from "react-router"
import "./ProductDetail.css"
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getProductById } from "../../services/product.services";
import useOrder from "../../context/useOrder";
 

export default function ProductDetail() {

    const [product, setProduct] = useState()

    const { addItemToOrder} = useOrder()
    const params = useParams()
    const id = params.id;

    useEffect(() => {
        obtenerElProducto()
    }, [])

    async function obtenerElProducto() {
        try {
            const product = await getProductById(id)
            setProduct(product)

        } catch (error) {
            Swal.fire({
                title: "Error",
                icon: "error",
                text: "Error al cargar el producto"
            })

        }
    }

    const categoryName = typeof product?.category === "object"
        ? (product?.category?.name ?? "")
        : (product?.category ?? "")

    return (
        <section className="detalles">
            <div className="det-img">
                <img
                    width="500"

                    src={product?.image}
                    alt={product?.name} />
                <p>${Number(product?.price ?? 0).toFixed(2)}</p>
                <button className="add-to-cart" onClick={()=> addItemToOrder(product)}>Agregar al carrito</button>
            </div>
            <div>
                <h2>{product?.name} </h2>
                <h6>{categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : ""}</h6>
                <ul>{(product?.description ?? "").split('\n').filter(line => line.trim() !== '').map((line, index) => {
                    const isTitle = !line.includes(':');

                    if (isTitle) {
                        return <p className="desc-title"  key={index}><strong>{line}</strong></p>
                    }

                    return (<li key={index}>{line}</li>);
                }

                )}</ul>
            </div>
        </section>

    )
}
