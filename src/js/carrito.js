let carrito = [];

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: Number(precio) });
    actualizarCarrito();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total-carrito");
    const contador = document.getElementById("contador-carrito");

    if (lista) lista.innerHTML = "";
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
        if (lista) {
            lista.innerHTML += `
                <li class="list-group-item d-flex justify-content-between align-items-center bg-dark text-white border-secondary">
                    <div>
                        <strong>${carrito[i].nombre}</strong><br>
                        <small>$${carrito[i].precio.toLocaleString("es-CO")}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="eliminarDelCarrito(${i})">X</button>
                </li>
            `;
        }
    }

    if (totalElemento) totalElemento.innerText = "$" + total.toLocaleString("es-CO");
    if (contador) contador.innerText = carrito.length;
}

function enviarWhatsApp() {
    if (carrito.length === 0) {
        alert("Agrega al menos un producto antes de enviar tu pedido.");
        return;
    }

    const telefono = "573164476122";
    let mensaje = "Hola Hamburguesas Juan K, quiero hacer el siguiente pedido:%0A%0A";
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        mensaje += "- " + carrito[i].nombre + " ($" + carrito[i].precio.toLocaleString("es-CO") + ")%0A";
        total += carrito[i].precio;
    }

    mensaje += "%0A*Total a pagar: $" + total.toLocaleString("es-CO") + "*";

    const url = "https://wa.me/" + telefono + "?text=" + mensaje;
    window.location.href = url;
}
