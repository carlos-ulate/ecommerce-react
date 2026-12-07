# ecommerce-react

## Descripción

**Ecommerce-react** es una aplicación web de comercio electrónico desarrollada con React. El proyecto implementa una arquitectura basada en componentes reutilizables y está organizado en distintas secciones: inicio, productos, carrito de compras, pasarela de pago, historial de pedidos, registro e inicio de sesión, contacto y un panel de administración para la gestión de usuarios, productos, pedidos y categorías.

Incluye autenticación de usuarios con persistencia de sesión, búsqueda y filtrado avanzado de catálogo, gestión de carrito de compras con control y notificación de stock, procesamiento de pagos mediante **ONVO Pay**, seguimiento de pedidos y validación de formularios. La interfaz cuenta con un diseño responsive, optimizado para dispositivos móviles, tablets y escritorio, y con una identidad visual moderna orientada al sector gaming.

## Demo / Despliegue

* **Frontend (Render):** [https://ecommerce-react-dzf1.onrender.com](https://ecommerce-react-dzf1.onrender.com)

## Tecnologías utilizadas

* **React**: construcción de la interfaz mediante componentes.
* **JavaScript (JS)**: lógica de la aplicación.
* **HTML5**: estructura de las páginas.
* **CSS3**: estilos y diseño responsive.
* **Vite**: herramienta de desarrollo y empaquetado.
* **Web Storage API (localStorage)**: persistencia de la sesión del usuario y del carrito de compras.
* **ONVO Pay**: integración de pasarela de pago para el procesamiento de compras.

## Secciones de la aplicación

* **Inicio**: página principal de la tienda.
* **Productos**: catálogo con barra de búsqueda y filtros por categoría, marca y tipo de teclados.
* **Carrito de compras**: visualización y gestión de productos seleccionados con validación de disponibilidad de inventario.
* **Checkout / Pago**: proceso de pago integrado con ONVO Pay.
* **Historial y seguimiento de compras**: consulta de pedidos realizados y estado de envío.
* **Registro / Inicio de sesión**: creación de cuentas y acceso de usuarios.
* **Contacto**: formulario de contacto.
* **Panel de administración**:
  * **Admin Users**: gestión de usuarios.
  * **Admin Products**: gestión de productos.
  * **Admin Orders**: gestión y seguimiento de pedidos.
  * **Admin Categories**: gestión de categorías del catálogo.

## Características principales

* Autenticación de usuarios (inicio de sesión y registro).
* Búsqueda en tiempo real desde la barra `search` y filtrado de productos por categoría, marca o tipo de teclados.
* Carrito de compras funcional con actualización de cantidades, eliminación de ítems y cálculo de totales.
* Control y notificación de stock: valida la disponibilidad en tiempo real y alerta al usuario si intenta agregar o comprar más unidades de las existentes.
* Procesamiento de pagos en línea mediante la pasarela **ONVO Pay**.
* Historial de compras y seguimiento detallado del estado de cada pedido.
* Validación de formularios: formato de correo electrónico, longitud mínima de contraseña y campos obligatorios.
* Persistencia de sesión y estado del carrito mediante `localStorage`.
* Panel de administración completo para gestionar usuarios, productos, pedidos y categorías.
* Diseño responsive adaptable a múltiples dispositivos.

## Próximas mejoras

* Sistema de reseñas y calificaciones de productos.
* Lista de deseos (wishlist) para guardar productos favoritos.

## Instalación y uso

1. Clona el repositorio:

```bash
git clone [https://github.com/carlos-ulate/ecommerce-react.git](https://github.com/carlos-ulate/ecommerce-react.git)
```
2. Entra a la carpeta del proyecto:
```bash
   cd ecommerce-react
```
3. Instala las dependencias:
```bash
   npm install
```
4. Inicia el servidor de desarrollo:
```bash
   npm run dev
```

## Autor

Carlos Ulate: [@carlos-ulate](https://github.com/carlos-ulate)
