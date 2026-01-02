let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const itemsCarrito = document.getElementById("items-carrito");
const total = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");
const btnComprar = document.getElementById("comprar");

function agregarAlCarrito(id) {
  fetch("./data/productos.json")
    .then(res => res.json())
    .then(productos => {
      const producto = productos.find(p => p.id === id);
      carrito.push(producto);
      guardarCarrito();
      renderCarrito();
      Swal.fire("Producto agregado", "", "success");
    });
}

function renderCarrito() {
  itemsCarrito.innerHTML = "";

  carrito.forEach((prod, index) => {
    const div = document.createElement("div");
    div.classList.add("item-carrito");

    div.innerHTML = `
      <p>${prod.nombre} - $${prod.precio}</p>
      <button onclick="eliminarProducto(${index})">❌</button>
    `;

    itemsCarrito.appendChild(div);
  });

  const totalCompra = carrito.reduce((acc, prod) => acc + prod.precio, 0);
  total.innerText = `Total: $${totalCompra}`;
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  renderCarrito();
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

btnVaciar.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  renderCarrito();
});

btnComprar.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  renderCarrito();

  Swal.fire("Gracias por tu compra", "Pedido realizado con éxito", "success");
});

renderCarrito();