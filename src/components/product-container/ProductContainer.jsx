import { useEffect, useState } from "react"
import { Link } from "react-router"
import ProductCard from "../product-card/ProductCard"
import { getProducts } from "../../services/product.services"
import "./ProductContainer.css"

function normalize(value) {
    return String(value ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase()
}

function getProductText(product) {
    const parts = [
        product.name,
        product.description,
        product.brand,
        product.marca,
        product.panelType,
        product.tipoPanel,
        product.keyboardType,
        product.tipoTeclado,
        typeof product.category === "object" ? product.category?.name : product.category,
    ]
    return normalize(parts.filter(Boolean).join(" "))
}

function matchesAnyTerm(text, terms) {
    return terms.some((term) => {
        const t = normalize(term)
        if (!t) return false
        if (t.length <= 2) {
            const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(text)
        }
        return text.includes(t)
    })
}

const EMPTY_ARRAY = []

export default function ProductContainer({
    searchTerm = "",
    selectedCategoryIds = EMPTY_ARRAY,
    selectedCategories = EMPTY_ARRAY,
    selectedBrands = EMPTY_ARRAY,
    selectedPanels = EMPTY_ARRAY,
    selectedKeyboards = EMPTY_ARRAY,
    limit,
    sortByStock = false,
    showViewMore = false,
    paginate = false,
    pageSize = 8,
}) {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [visibleCount, setVisibleCount] = useState(pageSize)

    useEffect(() => {
        obtenerProductos()
    }, [])

    async function obtenerProductos() {
        try {
            setLoading(true)
            const products = await getProducts()
            setProducts(products ?? [])
        } finally {
            setLoading(false)
        }
    }

    const normalizedSearch = normalize(searchTerm)
    const selected = (selectedCategories.length > 0 ? selectedCategories : selectedCategoryIds.map((id) => ({ id, name: "" })))
        .map((item) => ({
            id: normalize(item?.id ?? item ?? ""),
            name: normalize(item?.name ?? ""),
        }))
        .filter((item) => item.id || item.name)

    const filteredProducts = products.filter((product) => {
        const productName = normalize(product.name)
        const matchesSearch = !normalizedSearch || productName.includes(normalizedSearch)

        const rawCategory = product.category
        const candidates = []
        if (rawCategory && typeof rawCategory === "object") {
            if (rawCategory._id != null) candidates.push(String(rawCategory._id))
            if (rawCategory.id != null) candidates.push(String(rawCategory.id))
            if (rawCategory.name != null) candidates.push(String(rawCategory.name))
            if (rawCategory.slug != null) candidates.push(String(rawCategory.slug))
        } else if (rawCategory != null && rawCategory !== "") {
            candidates.push(String(rawCategory))
        }
        const normalizedCandidates = candidates.map(normalize).filter(Boolean)
        const matchesCategory = selected.length === 0
            || selected.some((sel) => normalizedCandidates.includes(sel.id) || (sel.name && normalizedCandidates.includes(sel.name)))

        const text = getProductText(product)
        const matchesBrand = selectedBrands.length === 0 || matchesAnyTerm(text, selectedBrands)
        const matchesPanel = selectedPanels.length === 0 || matchesAnyTerm(text, selectedPanels)
        const matchesKeyboard = selectedKeyboards.length === 0 || matchesAnyTerm(text, selectedKeyboards)

        return matchesSearch && matchesCategory && matchesBrand && matchesPanel && matchesKeyboard
    })

    const sortedProducts = sortByStock
        ? [...filteredProducts].sort((a, b) => Number(b.stock ?? 0) - Number(a.stock ?? 0))
        : filteredProducts

    const limitedProducts = limit ? sortedProducts.slice(0, limit) : sortedProducts

    const filtersKey = JSON.stringify({
        searchTerm,
        pageSize,
        selectedCategoryIds,
        selectedCategories,
        selectedBrands,
        selectedPanels,
        selectedKeyboards,
    })

    useEffect(() => {
        setVisibleCount(pageSize)
    }, [filtersKey, pageSize])

    const visibleProducts = paginate
        ? limitedProducts.slice(0, visibleCount)
        : limitedProducts
    const hasMore = paginate && visibleProducts.length < limitedProducts.length

    return (
        <>
            <div className="prod">
                <h2 className="section-title">Nuestros Productos</h2>
                <p className="section-text">
                    El inventario de hardware esta seleccionado especificamente para
                    cubrir desde jugadores casuales hasta competidores profesionales:{" "}
                </p>
            </div>
            <div className=" container">
                {loading && Array.from({ length: limit || pageSize }).map((_, i) => (
                    <div className="product-skeleton" key={i}>
                        <div className="product-skeleton-image" />
                        <div className="product-skeleton-body">
                            <div className="product-skeleton-line title" />
                            <div className="product-skeleton-line price" />
                            <div className="product-skeleton-line button" />
                        </div>
                    </div>
                ))}

                {!loading && visibleProducts.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}

                {!loading && visibleProducts.length === 0 && (
                    <p className="no-products-message">No se encontraron productos.</p>
                )}
            </div>

            {!loading && hasMore && (
                <div className="products-pagination">
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setVisibleCount((count) => count + pageSize)}
                    >
                        Cargar mas productos
                    </button>
                    <span className="products-pagination-info">
                        Mostrando {visibleProducts.length} de {limitedProducts.length}
                    </span>
                </div>
            )}

            {!loading && showViewMore && (
                <div className="view-more-products">
                    <Link to="/products" className="view-more-products-btn">Ver mas productos</Link>
                </div>
            )}
        </>
    )
}
