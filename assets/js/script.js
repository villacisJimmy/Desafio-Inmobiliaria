import { propiedades_venta, propiedades_alquiler, imagenesVenta, imagenesAlquiler } from "./datos.js"
import { renderPropiedades } from "./render.js"

const contenedorVenta = document.querySelector("#contenedor-venta")
const contenedorAlquiler = document.querySelector("#contenedor-alquiler")

renderPropiedades(propiedades_venta, imagenesVenta, contenedorVenta, 3)
renderPropiedades(propiedades_alquiler, imagenesAlquiler, contenedorAlquiler, 3)