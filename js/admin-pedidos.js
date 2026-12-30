
document.addEventListener("DOMContentLoaded", function () {

    // Verificar acceso de administrador
    const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

    if (!Sesion || Sesion.rol !== "admin") {
        window.location.href = "login.html";
        return;
    }

    const TotalPedidos = document.getElementById("total-pedidos");
    const PedidosRecibidos = document.getElementById("pedidos-recibidos");
    const PedidosPreparacion = document.getElementById("pedidos-preparacion");
    const PedidosEnviados = document.getElementById("pedidos-enviados");
    const ContenedorPedidos = document.getElementById("contenedor-pedidos-admin");
    const AnioActual = document.getElementById("anio-actual");

    AnioActual.textContent = new Date().getFullYear();

    const EstadosPedido = [
        "Pedido recibido",
        "Pedido confirmado",
        "En preparación",
        "Enviado",
        "En camino",
        "Entregado",
        "Cancelado"
    ];

    function MostrarPedidos() {

        const Pedidos = JSON.parse(
            localStorage.getItem("HistorialPedidos")
        ) || [];

        ContenedorPedidos.innerHTML = "";

        // Actualizar resumen
        TotalPedidos.textContent = Pedidos.length;

        PedidosRecibidos.textContent = Pedidos.filter(function (Pedido) {
            return Pedido.estado === "Pedido recibido";
        }).length;

        PedidosPreparacion.textContent = Pedidos.filter(function (Pedido) {
            return Pedido.estado === "En preparación";
        }).length;

        PedidosEnviados.textContent = Pedidos.filter(function (Pedido) {
            return Pedido.estado === "Enviado" || Pedido.estado === "En camino";
        }).length;

        if (Pedidos.length === 0) {

            ContenedorPedidos.innerHTML = `
                <p class="mensaje-vacio">
                    Todavía no hay pedidos registrados.
                </p>
            `;

            return;

        }

        Pedidos.forEach(function (Pedido) {

            const ElementoPedido = document.createElement("article");

            ElementoPedido.className = "tarjeta-admin-pedido";

            ElementoPedido.innerHTML = `
                <div class="datos-admin-pedido">

                    <div>
                        <h3>Pedido ${Pedido.numero}</h3>
                        <p>Fecha: ${Pedido.fecha}</p>
                    </div>

                    <div>
                        <p><strong>Cliente:</strong> ${Pedido.cliente.nombre}</p>
                        <p><strong>Correo:</strong> ${Pedido.cliente.correo}</p>
                        <p><strong>Teléfono:</strong> ${Pedido.cliente.telefono}</p>
                        <p><strong>Dirección:</strong> ${Pedido.cliente.direccion}</p>
                    </div>

                    <div>
                        <p><strong>Método de pago:</strong> ${Pedido.cliente.metodoPago}</p>
                        <p><strong>Productos:</strong> ${Pedido.cantidad}</p>
                        <p><strong>Total:</strong> $${Pedido.total.toFixed(2)}</p>
                    </div>

                </div>

                <div class="productos-admin-pedido">
                    <h4>Productos comprados</h4>
                </div>

                <div class="actualizar-estado-pedido">

                    <label>Estado del pedido</label>

                    <select class="selector-estado-pedido">

                        ${EstadosPedido.map(function (Estado) {
                            return `
                                <option value="${Estado}" ${Pedido.estado === Estado ? "selected" : ""}>
                                    ${Estado}
                                </option>
                            `;
                        }).join("")}

                    </select>

                    <button type="button" class="boton-actualizar-pedido">
                        Actualizar estado
                    </button>

                    <p class="mensaje-estado-pedido"></p>

                </div>
            `;

            const ContenedorProductos = ElementoPedido.querySelector(
                ".productos-admin-pedido"
            );

            Pedido.productos.forEach(function (Producto) {

                const ElementoProducto = document.createElement("div");

                ElementoProducto.className = "detalle-producto-pedido";

                ElementoProducto.innerHTML = `
                    <img src="${Producto.imagen}" alt="${Producto.nombre}">

                    <div>
                        <h4>${Producto.nombre}</h4>
                        <p>Marca: ${Producto.marca}</p>
                        <p>Talla: ${Producto.talla}</p>
                        <p>Cantidad: ${Producto.cantidad}</p>
                    </div>
                `;

                ContenedorProductos.appendChild(ElementoProducto);

            });

            const SelectorEstado = ElementoPedido.querySelector(
                ".selector-estado-pedido"
            );

            const BotonActualizar = ElementoPedido.querySelector(
                ".boton-actualizar-pedido"
            );

            const MensajeEstado = ElementoPedido.querySelector(
                ".mensaje-estado-pedido"
            );

            BotonActualizar.addEventListener("click", function () {

                const NuevoEstado = SelectorEstado.value;

                const PedidosActualizados = JSON.parse(
                    localStorage.getItem("HistorialPedidos")
                ) || [];

                const IndicePedido = PedidosActualizados.findIndex(function (Elemento) {
                    return Elemento.numero === Pedido.numero;
                });

                if (IndicePedido === -1) {
                    MensajeEstado.textContent = "No se encontró el pedido.";
                    return;
                }

                const PedidoActual = PedidosActualizados[IndicePedido];

                if (PedidoActual.estado !== NuevoEstado) {

                    PedidoActual.estado = NuevoEstado;

                    if (!PedidoActual.historialEstados) {
                        PedidoActual.historialEstados = [];
                    }

                    PedidoActual.historialEstados.push({
                        estado: NuevoEstado,
                        fecha: new Date().toLocaleString("es-MX")
                    });

                    localStorage.setItem(
                        "HistorialPedidos",
                        JSON.stringify(PedidosActualizados)
                    );

                    MensajeEstado.textContent = "¡Estado actualizado correctamente!";

                    MostrarPedidos();

                } else {

                    MensajeEstado.textContent = "El pedido ya tiene ese estado.";

                }

            });

            ContenedorPedidos.appendChild(ElementoPedido);

        });

    }

    MostrarPedidos();

});
