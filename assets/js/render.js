// Aquí vive la función reutilizable. Esta función sirve para todas las páginas.

export function renderPropiedades(propiedades, imagenes, contenedor, limite){

let html = ""

propiedades.slice(0, limite).forEach((propiedad, index) => {

const imagen = imagenes[index % imagenes.length]

let fumar = propiedad.permitido_fumar === "Sí"
  ? `<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>`
  : `<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>`

let mascotas = propiedad.permitido_mascotas === "Sí"
  ? `<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>`
  : `<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>`

html += `
<div class="col-md-4 mb-4">
<div class="card">

<img src="${imagen}" class="card-img-top">

<div class="card-body">

<h5 class="card-title">${propiedad.titulo}</h5>

<p class="card-text">${propiedad.leyenda}</p>

<p><i class="fas fa-map-marker-alt"></i> ${propiedad.direccion}</p>

<p>
<i class="fas fa-bed"></i> ${propiedad.cantidad_habitaciones}
|
<i class="fas fa-bath"></i> ${propiedad.cantidad_baños}
</p>

<p><i class="fas fa-dollar-sign"></i> ${propiedad.precio}</p>

${fumar}
${mascotas}

</div>
</div>
</div>
`
})

contenedor.innerHTML = html

}