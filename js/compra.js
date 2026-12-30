
document.addEventListener("DOMContentLoaded", function () {

    const productosResumen = document.getElementById("productos-resumen-compra");
    const contadorCarrito = document.getElementById("contador-carrito");
    const cantidadCompra = document.getElementById("cantidad-compra");
    const subtotalCompra = document.getElementById("subtotal-compra");
    const totalCompra = document.getElementById("total-compra");
    const formularioCompra = document.getElementById("formulario-compra");
    const anioActual = document.getElementById("anio-actual");

    let Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

    if (anioActual) {
        anioActual.textContent = new Date().getFullYear();
    }

    if (Carrito.length === 0) {
        alert("Tu carrito está vacío.");
        window.location.href = "catalogo.html";
        return;
    }

    function MostrarResumenCompra() {

        productosResumen.innerHTML = "";

        let CantidadTotal = 0;
        let Subtotal = 0;

        Carrito.forEach(function (Producto) {

            const TotalProducto = Producto.precio * Producto.cantidad;

            CantidadTotal += Producto.cantidad;
            Subtotal += TotalProducto;

            const ElementoProducto = document.createElement("div");

            ElementoProducto.className = "producto-resumen-compra";

            ElementoProducto.innerHTML = `
                <div>
                    <h3>${Producto.nombre}</h3>
                    <p>${Producto.marca}</p>
                    <p>Talla: ${Producto.talla}</p>
                    <p>Cantidad: ${Producto.cantidad}</p>
                </div>

                <strong>$${TotalProducto.toFixed(2)}</strong>
            `;

            productosResumen.appendChild(ElementoProducto);

        });

        if (contadorCarrito) {
            contadorCarrito.textContent = CantidadTotal;
        }

        cantidadCompra.textContent = CantidadTotal;
        subtotalCompra.textContent = "$" + Subtotal.toFixed(2);
        totalCompra.textContent = "$" + Subtotal.toFixed(2);

    }

    formularioCompra.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const MetodoPago = document.querySelector(
            'input[name="metodo-pago"]:checked'
        );

        if (!MetodoPago) {
            alert("Selecciona un método de pago.");
            return;
        }

        let Subtotal = 0;
        let CantidadTotal = 0;

        Carrito.forEach(function (Producto) {
            Subtotal += Producto.precio * Producto.cantidad;
            CantidadTotal += Producto.cantidad;
        });

        const NumeroPedido = "RS-" + Date.now().toString().slice(-8);
        const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

        const Pedido = {

            numero: NumeroPedido,

            usuarioId: Sesion ? Sesion.id : null,

            fecha: new Date().toLocaleDateString("es-MX"),

            estado: "Pedido recibido",

            historialEstados: [
                {
                    estado: "Pedido recibido",
                    fecha: new Date().toLocaleString("es-MX")
                }
            ],

            productos: Carrito,

            total: Subtotal,

            cantidad: CantidadTotal,

            cliente: {

                nombre: document.getElementById("nombre-cliente").value,

                correo: document.getElementById("correo-cliente").value,

                telefono: document.getElementById("telefono-cliente").value,

                direccion:
                    document.getElementById("calle-cliente").value + ", " +
                    document.getElementById("colonia-cliente").value + ", " +
                    document.getElementById("ciudad-cliente").value + ", C.P. " +
                    document.getElementById("codigo-postal").value,

                metodoPago: MetodoPago.value

            }

        };

// Guardar el último pedido para la confirmación
        localStorage.setItem(
            "PedidoConfirmado",
            JSON.stringify(Pedido)
        );

// Obtener el historial de compras
        const HistorialPedidos = JSON.parse(
            localStorage.getItem("HistorialPedidos")
        ) || [];

// Agregar el nuevo pedido al historial
        HistorialPedidos.push(Pedido);

// Guardar el historial actualizado
        localStorage.setItem(
            "HistorialPedidos",
            JSON.stringify(HistorialPedidos)
        );

// Vaciar el carrito
        localStorage.removeItem("Carrito");

// Ir a la confirmación
        window.location.href = "confirmacion.html";

    });

    MostrarResumenCompra();

});
