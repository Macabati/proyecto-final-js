const contenedorProductos = document.getElementById("contenedor-productos");

fetch("./data/productos.json")
    .then(response => response.json())
    .then(productos => {
        productos.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("producto");

   div.innerHTML = `
  <img src="assets/img/${producto.img}" alt="${producto.nombre}" class="img-producto">
  <h3>${producto.nombre}</h3>
  <p>$${producto.precio}</p>
  <button onclick="agregarAlCarrito(${producto.id})">
    Agregar al carrito
  </button>
`;

            contenedorProductos.appendChild(div);
        });
    })
    .catch(error => {
        Swal.fire("Error", "No se pudieron cargar los productos", "error");
    });