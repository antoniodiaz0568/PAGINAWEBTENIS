
document.addEventListener("DOMContentLoaded", function () {

    const NumeroPedido = document.getElementById("numero-pedido");
    const BotonBuscar = document.getElementById("buscar-pedido");
    const MensajeBusqueda = document.getElementById("mensaje-busqueda-pedido");
    const ResultadoSeguimiento = document.getElementById("resultado-seguimiento");
    const DatosPedido = document.getElementById("datos-pedido-seguimiento");
    const ProgresoPedido = document.getElementById("progreso-pedido");
    const HistorialEstados = document.getElementById("historial-estados-pedido");
    const AnioActual = document.getElementById("anio-actual");

    AnioActual.textContent = new Date().getFullYear();

    const EstadosPedido = [
        "Pedido recibido",
        "Pedido confirmado",
        "En preparación",
        "Enviado",
        "En camino",
        "Entregado"
    ];

    function BuscarPedido() {

        const NumeroBuscado = NumeroPedido.value.trim().toUpperCase();

        MensajeBusqueda.textContent = "";
        ResultadoSeguimiento.style.display = "none";

        if (NumeroBuscado === "") {
            MensajeBusqueda.textContent = "Ingresa tu número de pedido.";
            return;
        }

        const Pedidos = JSON.parse(
            localStorage.getItem("HistorialPedidos")
        ) || [];

        const Pedido = Pedidos.find(function (Elemento) {
            return Elemento.numero.toUpperCase() === NumeroBuscado;
        });

        if (!Pedido) {
            MensajeBusqueda.textContent = "No encontramos ningún pedido con ese número.";
            return;
        }

        MostrarPedido(Pedido);

    }

    function MostrarPedido(Pedido) {

        ResultadoSeguimiento.style.display = "block";

        DatosPedido.innerHTML = `
            <p><strong>Número de pedido:</strong> ${Pedido.numero}</p>
            <p><strong>Fecha de compra:</strong> ${Pedido.fecha}</p>
            <p><strong>Cliente:</strong> ${Pedido.cliente.nombre}</p>
            <p><strong>Cantidad de productos:</strong> ${Pedido.cantidad}</p>
            <p><strong>Total:</strong> $${Pedido.total.toFixed(2)}</p>
            <p><strong>Estado actual:</strong> ${Pedido.estado || "Pedido recibido"}</p>
        `;

        MostrarProgreso(Pedido);

        MostrarHistorialEstados(Pedido);

    }

    function MostrarProgreso(Pedido) {

        ProgresoPedido.innerHTML = "";

        const EstadoActual = Pedido.estado || "Pedido recibido";

        if (EstadoActual === "Cancelado") {

            ProgresoPedido.innerHTML = `
                <div class="pedido-cancelado">
                    <h3>Pedido cancelado</h3>
                    <p>Este pedido ha sido cancelado.</p>
                </div>
            `;

            return;

        }

        const IndiceActual = EstadosPedido.indexOf(EstadoActual);

        EstadosPedido.forEach(function (Estado, Indice) {

            const Paso = document.createElement("div");

            Paso.className = "paso-progreso-pedido";

            if (Indice <= IndiceActual) {
                Paso.classList.add("completado");
            }

            Paso.innerHTML = `
                <div class="circulo-progreso">
                    ${Indice <= IndiceActual ? "✓" : Indice + 1}
                </div>

                <div class="texto-progreso">
                    <strong>${Estado}</strong>
                </div>
            `;

            ProgresoPedido.appendChild(Paso);

        });

    }

    function MostrarHistorialEstados(Pedido) {

        HistorialEstados.innerHTML = "";

        const Historial = Pedido.historialEstados || [
            {
                estado: Pedido.estado || "Pedido recibido",
                fecha: Pedido.fecha
            }
        ];

        Historial.forEach(function (Registro) {

            const Elemento = document.createElement("div");

            Elemento.className = "registro-estado-pedido";

            Elemento.innerHTML = `
                <div>
                    <strong>${Registro.estado}</strong>
                    <p>${Registro.fecha}</p>
                </div>
            `;

            HistorialEstados.appendChild(Elemento);

        });

    }

    BotonBuscar.addEventListener("click", BuscarPedido);

    NumeroPedido.addEventListener("keydown", function (Evento) {

        if (Evento.key === "Enter") {
            BuscarPedido();
        }

    });

});
