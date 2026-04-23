// VARIABLES GLOBALES
let productos = []
let carrito = JSON.parse(localStorage.getItem("carrito")) || []
let oro = JSON.parse(localStorage.getItem("oro")) || 500 // 👈 SOLUCIÓN IMPORTANTE

// DOM
const contenedorProductos = document.getElementById("productos")
const contenedorCarrito = document.getElementById("carrito")
const spanOro = document.getElementById("oro")
const btnRecargar = document.getElementById("recargar")
const btnComprar = document.getElementById("comprar")

// ACTUALIZAR UI
function actualizarUI() {
  spanOro.textContent = oro

  contenedorCarrito.innerHTML = ""
  carrito.forEach(item => {
    const li = document.createElement("li")
    li.textContent = `${item.nombre} - ${item.precio} oro`
    contenedorCarrito.appendChild(li)
  })
}

// GUARDAR EN STORAGE
function guardarDatos() {
  localStorage.setItem("carrito", JSON.stringify(carrito))
  localStorage.setItem("oro", JSON.stringify(oro))
}

// CARGAR PRODUCTOS (ASYNC)
async function cargarProductos() {
  const response = await fetch("../data/productos.json")
  productos = await response.json()
  renderProductos()
}

// RENDER PRODUCTOS
function renderProductos() {
  productos.forEach(prod => {
    const div = document.createElement("div")
    div.innerHTML = `
      <h3>${prod.nombre}</h3>
      <p>${prod.precio} oro</p>
      <button>Comprar</button>
    `

    const btn = div.querySelector("button")
    btn.addEventListener("click", () => agregarAlCarrito(prod))

    contenedorProductos.appendChild(div)
  })
}
    const btnVaciar = document.getElementById("vaciar")


    btnVaciar.addEventListener("click", () => {
  Swal.fire({
    title: "¿Vaciar carrito?",
    text: "Se eliminarán todas las armas",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar"
  }).then(result => {
    if (result.isConfirmed) {
      carrito = []
      guardarDatos()
      actualizarUI()
    }
  })
})
// AGREGAR AL CARRITO
function agregarAlCarrito(producto) {
  carrito.push(producto)
  guardarDatos()
  actualizarUI()
}

// RECARGAR ORO
btnRecargar.addEventListener("click", () => {
  oro += 100
  guardarDatos()
  actualizarUI()
})

// FINALIZAR COMPRA
btnComprar.addEventListener("click", () => {
  const total = carrito.reduce((acc, prod) => acc + prod.precio, 0)

  if (total > oro) {
    Swal.fire({
  title: "Oro insuficiente",
  text: "No puedes comprar estas armas",
  icon: "error"
})
    return
  }

  oro -= total
  carrito = []

  guardarDatos()
  actualizarUI()
})

// INICIALIZAR
cargarProductos()
actualizarUI()