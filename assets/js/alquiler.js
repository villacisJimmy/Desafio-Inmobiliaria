import { propiedades_alquiler, imagenesAlquiler } from "./datos.js"
import { renderPropiedades } from "./render.js"

const contenedorAlquiler = document.querySelector("#contenedor-alquiler")

renderPropiedades(propiedades_alquiler, imagenesAlquiler, contenedorAlquiler, propiedades_alquiler.length)