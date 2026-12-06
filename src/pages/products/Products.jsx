import "./Products.css"
import ProductContainer from "../../components/product-container/ProductContainer";
import { useEffect, useState } from "react";
import { getCategories } from "../../services/category.services.js";




export default function Products() {

    const [categories, setCategories] = useState([]


    )

    useEffect(() => {
        (async () => {
            try {
                const data = await getCategories()
                const list = Array.isArray(data) ? data : []
                setCategories(list.filter((c) => c.active !== false))
            } catch (error) {
                console.log(error)
                setCategories([])
            }
        })()
    }, [])



    return (
        <>
            <div className="prod-title">
                <h1>Productos</h1>
                <p>
                    Equipamiento de alta gama para jugadores exigentes. Encuentra los mejores
                    componentes y periféricos para forjar tu estación de batalla.
                </p>
            </div>
            <div className="product-layout">
                <input type="checkbox" name="" id="filtrar" />
                <label htmlFor="filtrar">Filtrar</label>
                <aside className="filter-bar">
                    <div className="marcas">
                        <h5>Marcas</h5>
                        <div className="check">
                            <input type="checkbox" id="asus" name="asus" defaultValue="Asus" />
                            <label htmlFor="asus">Asus</label>
                        </div>
                        <div className="check">
                            <input type="checkbox" id="msi" name="msi" defaultValue="Msi" />
                            <label htmlFor="msi">Msi</label>
                        </div>
                        <div className="check">
                            <input type="checkbox" id="razer" name="razer" defaultValue="Razer" />
                            <label htmlFor="razer">Razer</label>
                        </div>
                        <div className="check">
                            <input
                                type="checkbox"
                                id="redragon"
                                name="redragon"
                                defaultValue="Redragon"
                            />
                            <label htmlFor="redragon">Redragon</label>
                        </div>
                        <div className="check">
                            <input type="checkbox" id="xyz" name="xyz" defaultValue="XYZ" />
                            <label htmlFor="xyz">XYZ</label>
                        </div>
                        <div className="check">
                            <input type="checkbox" id="adata" name="adata" defaultValue="Adata" />
                            <label htmlFor="adata">Adata</label>
                        </div>
                        <div className="check">
                            <input
                                type="checkbox"
                                id="samsung"
                                name="samsung"
                                defaultValue="Samsung"
                            />
                            <label htmlFor="samsung">Samsung</label>
                        </div>
                        <div className="check">
                            <input
                                type="checkbox"
                                id="logitech"
                                name="logitech"
                                defaultValue="Logitech"
                            />
                            <label htmlFor="logitech">Logitech</label>
                        </div>
                        <div className="check">
                            <input
                                type="checkbox"
                                id="darkflash"
                                name="darkflash"
                                defaultValue="Darkflash"
                            />
                            <label htmlFor="darkflash">Darkflash</label>
                        </div>
                    </div>
                    <br />
                    <div className="category">
                        {categories.map((c) => {

                            const inputId = `cat-${c._id ?? c.id ?? c.name}`;
                            const value = c._id ?? c.id ?? c.name;
                            return (

                                <div className="check" key={c._id ?? c.id ?? c.name}>

                                    <input
                                        type="checkbox"
                                        id={inputId}
                                        name="category"
                                        value={value} />



                                    <label htmlFor={inputId}>{c.name ?? c.title}</label>


                                </div>

                            )

                        }

                        )}


                        <br />
                        <div className="panel">
                            <h5>Tipo de Panel</h5>
                            <div className="check">
                                <input type="checkbox" id="ips" name="ips" defaultValue="IPS" />
                                <label htmlFor="ips">IPS</label>
                            </div>
                            <div className="check">
                                <input type="checkbox" id="oled" name="oled" defaultValue="OLED" />
                                <label htmlFor="oled">OLED</label>
                            </div>
                            <div className="check">
                                <input type="checkbox" id="va" name="va" defaultValue="VA" />
                                <label htmlFor="va">VA</label>
                            </div>
                        </div>
                        <br />
                        <div className="teclado">
                            <h5>Tipo de Teclado</h5>
                            <div className="check">
                                <input
                                    type="checkbox"
                                    id="mecanico"
                                    name="mecanico"
                                    defaultValue="Mecanico"
                                />
                                <label htmlFor="mecanico">Mecanico</label>
                            </div>
                            <div className="check">
                                <input
                                    type="checkbox"
                                    id="membrana"
                                    name="membrana"
                                    defaultValue="Membrana"
                                />
                                <label htmlFor="membrana">Membrana</label>
                            </div>
                        </div>
                    </div>
                </aside >
                <section className="product-section product">

                    <ProductContainer />

                </section>
            </div >
        </>

    )
}
