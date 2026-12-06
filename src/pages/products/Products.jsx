import "./Products.css"
import ProductContainer from "../../components/product-container/ProductContainer";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { getCategories } from "../../services/category.services.js";

const BRAND_OPTIONS = ["Asus", "Msi", "Razer", "Redragon", "XYZ", "Adata", "Samsung", "Logitech", "Darkflash"]
const PANEL_OPTIONS = ["IPS", "OLED", "VA"]
const KEYBOARD_OPTIONS = ["Mecanico", "Membrana"]

export default function Products() {

    const [categories, setCategories] = useState([])
    const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedBrands, setSelectedBrands] = useState([])
    const [selectedPanels, setSelectedPanels] = useState([])
    const [selectedKeyboards, setSelectedKeyboards] = useState([])
    const [searchParams] = useSearchParams()
    const searchTerm = searchParams.get("search")?.trim() ?? ""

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

    function toggleValue(setter, value) {
        setter((prev) => prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value])
    }

    function handleCategoryChange(category) {
        const id = String(category._id ?? category.id ?? category.name)
        setSelectedCategories((prev) =>
            prev.some((item) => item.id === id)
                ? prev.filter((item) => item.id !== id)
                : [...prev, { id, name: category.name ?? category.title ?? "" }]
        )
    }

    return (
        <>
            <div className="prod-title">
                <h1>Productos</h1>
                <p>
                    Equipamiento de alta gama para jugadores exigentes. Encuentra los mejores
                    componentes y perifericos para forjar tu estacion de batalla.
                </p>
            </div>
            <div className="product-layout">
                <input type="checkbox" name="" id="filtrar" />
                <label htmlFor="filtrar">Filtrar</label>
                <aside className="filter-bar">
                    <div className="marcas">
                        <h5>Marcas</h5>
                        {BRAND_OPTIONS.map((brand) => {
                            const id = `brand-${brand.toLowerCase()}`
                            return (
                                <div className="check" key={brand}>
                                    <input
                                        type="checkbox"
                                        id={id}
                                        name={id}
                                        value={brand}
                                        checked={selectedBrands.includes(brand)}
                                        onChange={() => toggleValue(setSelectedBrands, brand)}
                                    />
                                    <label htmlFor={id}>{brand}</label>
                                </div>
                            )
                        })}
                    </div>
                    <br />
                    <div className="category">
                        <h5>Categorias</h5>
                        {categories.map((c) => {
                            const inputId = `cat-${c._id ?? c.id ?? c.name}`;
                            const value = String(c._id ?? c.id ?? c.name);
                            return (
                                <div className="check" key={c._id ?? c.id ?? c.name}>
                                    <input
                                        type="checkbox"
                                        id={inputId}
                                        name="category"
                                        value={value}
                                        checked={selectedCategories.some((item) => item.id === value)}
                                        onChange={() => handleCategoryChange(c)}
                                    />
                                    <label htmlFor={inputId}>{c.name ?? c.title}</label>
                                </div>
                            )
                        })}
                        <br />
                        <div className="panel">
                            <h5>Tipo de Panel</h5>
                            {PANEL_OPTIONS.map((panel) => {
                                const id = `panel-${panel.toLowerCase()}`
                                return (
                                    <div className="check" key={panel}>
                                        <input
                                            type="checkbox"
                                            id={id}
                                            name={id}
                                            value={panel}
                                            checked={selectedPanels.includes(panel)}
                                            onChange={() => toggleValue(setSelectedPanels, panel)}
                                        />
                                        <label htmlFor={id}>{panel}</label>
                                    </div>
                                )
                            })}
                        </div>
                        <br />
                        <div className="teclado">
                            <h5>Tipo de Teclado</h5>
                            {KEYBOARD_OPTIONS.map((keyboard) => {
                                const id = `keyboard-${keyboard.toLowerCase()}`
                                return (
                                    <div className="check" key={keyboard}>
                                        <input
                                            type="checkbox"
                                            id={id}
                                            name={id}
                                            value={keyboard}
                                            checked={selectedKeyboards.includes(keyboard)}
                                            onChange={() => toggleValue(setSelectedKeyboards, keyboard)}
                                        />
                                        <label htmlFor={id}>{keyboard}</label>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </aside >
                <section className="product-section product">
                    <ProductContainer
                        searchTerm={searchTerm}
                        selectedCategories={selectedCategories}
                        selectedBrands={selectedBrands}
                        selectedPanels={selectedPanels}
                        selectedKeyboards={selectedKeyboards}
                        paginate={true}
                        pageSize={8}
                    />
                </section>
            </div >
        </>
    )
}
