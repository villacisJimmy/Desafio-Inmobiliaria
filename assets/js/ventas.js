import { propiedades_venta, imagenesVenta } from "./datos.js"
import { renderPropiedades } from "./render.js"

const contenedorVenta = document.querySelector("#contenedor-venta")

renderPropiedades(propiedades_venta, imagenesVenta, contenedorVenta, propiedades_venta.length)