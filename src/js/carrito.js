let carrito = [];

function agregarProducto(nombre, precio) {
  let existente = carrito.find(item => item.nombre === nombre);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
  }

  actualizarVistaCarrito();
  mostrarAviso(nombre);
}

function mostrarAviso(nombre) {
  let texto = document.getElementById("textoAviso");
  let toastElemento = document.getElementById("avisoAgregado");
  texto.textContent = "Agregaste " + nombre + " a tu pedido.";
  let toast = new bootstrap.Toast(toastElemento, { delay: 1800 });
  toast.show();
}

function filtrarMenu(categoria, boton) {
  let botones = document.querySelectorAll(".btn-filtro");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove("activo");
  }
  boton.classList.add("activo");

  let tarjetas = document.querySelectorAll(".item-menu");
  for (let i = 0; i < tarjetas.length; i++) {
    let catTarjeta = tarjetas[i].getAttribute("data-categoria");
    if (categoria === "todos" || catTarjeta === categoria) {
      tarjetas[i].style.display = "block";
    } else {
      tarjetas[i].style.display = "none";
    }
  }
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
  let lista = document.getElementById("listaCarrito");
  let contador = document.getElementById("contadorCarrito");
  let totalTexto = document.getElementById("totalCarrito");

  let totalItems = 0;
  let totalPrecio = 0;

  for (let i = 0; i < carrito.length; i++) {
    totalItems += carrito[i].cantidad;
    totalPrecio += carrito[i].precio * carrito[i].cantidad;
  }

  contador.textContent = totalItems;
  totalTexto.textContent = "$" + totalPrecio.toLocaleString("es-CO");

  if (carrito.length === 0) {
    lista.innerHTML = '<p class="text-secondary">Aún no has agregado productos.</p>';
    return;
  }

  let html = "";
  for (let i = 0; i < carrito.length; i++) {
    let item = carrito[i];
    let subtotal = item.precio * item.cantidad;
    html += `
      <div class="item-carrito p-2 mb-2 d-flex justify-content-between align-items-center">
        <div>
          <div class="fw-bold">${item.nombre} (x${item.cantidad})</div>
          <small class="text-warning">$${subtotal.toLocaleString("es-CO")}</small>
        </div>
        <button class="btn btn-outline-danger btn-sm" onclick="eliminarProducto(${i})">Quitar</button>
      </div>
    `;
  }

  lista.innerHTML = html;
}

function enviarWhatsApp() {
  if (carrito.length === 0) {
    alert("Agrega al menos un producto antes de enviar el pedido.");
    return;
  }

  let nombre = document.getElementById("nombreCliente").value.trim();
  let direccion = document.getElementById("direccionCliente").value.trim();

  if (nombre === "" || direccion === "") {
    alert("Por favor escribe tu nombre y dirección o número de mesa.");
    return;
  }

  // Cambia este número por el WhatsApp real de Juan K cuando cierres la venta
  let telefono = "573000000000";
  let mensaje = "Hola Hamburguesas Juan K, quiero hacer el siguiente pedido:%0A%0A";
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    let item = carrito[i];
    let subtotal = item.precio * item.cantidad;
    total += subtotal;
    mensaje += `- ${item.cantidad}x ${item.nombre}: $${subtotal.toLocaleString("es-CO")}%0A`;
  }

  mensaje += `%0A*Total:* $${total.toLocaleString("es-CO")}%0A`;
  mensaje += `*Cliente:* ${nombre}%0A`;
  mensaje += `*Entrega:* ${direccion}`;

  let url = `https://wa.me/${telefono}?text=${mensaje}`;
  window.open(url, "_blank");
}