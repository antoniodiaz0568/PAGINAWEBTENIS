
document.addEventListener("DOMContentLoaded", function () {

    const Pedido = JSON.parse(localStorage.getItem("PedidoConfirmado"));

    const anioActual = document.getElementById("anio-actual");

    if (anioActual) {
        anioActual.textContent = new Date().getFullYear();
    }

    if (!Pedido) {
        alert("No se encontró información del pedido.");
        window.location.href = "catalogo.html";
        return;
    }

    document.getElementById("numero-pedido").textContent = Pedido.numero;

    document.getElementById("fecha-pedido").textContent =
        "Fecha del pedido: " + Pedido.fecha;

    document.getElementById("nombre-confirmacion").textContent =
        "Nombre: " + Pedido.cliente.nombre;

    document.getElementById("correo-confirmacion").textContent =
        "Correo: " + Pedido.cliente.correo;

    document.getElementById("telefono-confirmacion").textContent =
        "Teléfono: " + Pedido.cliente.telefono;

    document.getElementById("direccion-confirmacion").textContent =
        "Dirección: " + Pedido.cliente.direccion;

    document.getElementById("metodo-confirmacion").textContent =
        "Método de pago: " + Pedido.cliente.metodoPago;

    const productosConfirmacion =
        document.getElementById("productos-confirmacion");

    let CantidadTotal = 0;

    Pedido.productos.forEach(function (Producto) {

        CantidadTotal += Producto.cantidad;

        const ElementoProducto = document.createElement("div");

        ElementoProducto.className = "producto-resumen-compra";

        ElementoProducto.innerHTML = `
            <div>
                <h3>${Producto.nombre}</h3>
                <p>${Producto.marca}</p>
                <p>Talla: ${Producto.talla}</p>
                <p>Cantidad: ${Producto.cantidad}</p>
            </div>

            <strong>$${(Producto.precio * Producto.cantidad).toFixed(2)}</strong>
        `;

        productosConfirmacion.appendChild(ElementoProducto);

    });

    document.getElementById("cantidad-confirmacion").textContent =
        CantidadTotal;

    document.getElementById("total-confirmacion").textContent =
        "$" + Pedido.total.toFixed(2);

    document.getElementById("contador-carrito").textContent = "0";

});
