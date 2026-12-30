
document.addEventListener("DOMContentLoaded", function () {

    const NombreCuenta = document.getElementById("nombre-cuenta");
    const CorreoCuenta = document.getElementById("correo-cuenta");
    const TelefonoCuenta = document.getElementById("telefono-cuenta");
    const BotonCerrarSesion = document.getElementById("cerrar-sesion");
    const AccesoAdministracion = document.getElementById("acceso-administracion");
    const AccesoProductos = document.getElementById("acceso-productos");
    const HistorialPedidos = document.getElementById("historial-pedidos");
    const AnioActual = document.getElementById("anio-actual");
    const BotonEditar = document.getElementById("editar-informacion");
    const FormularioEdicion = document.getElementById("formulario-edicion-cuenta");
    const EditarNombre = document.getElementById("editar-nombre");
    const EditarTelefono = document.getElementById("editar-telefono");
    const BotonGuardar = document.getElementById("guardar-informacion");
    const BotonCancelar = document.getElementById("cancelar-edicion");
    const MensajeEdicion = document.getElementById("mensaje-edicion-cuenta");
    const BotonMostrarContrasena = document.getElementById("mostrar-cambio-contrasena");
    const FormularioContrasena = document.getElementById("formulario-cambio-contrasena");
    const ContrasenaActual = document.getElementById("contrasena-actual");
    const NuevaContrasena = document.getElementById("nueva-contrasena");
    const ConfirmarNuevaContrasena = document.getElementById("confirmar-nueva-contrasena");
    const BotonGuardarContrasena = document.getElementById("guardar-contrasena");
    const BotonCancelarContrasena = document.getElementById("cancelar-contrasena");
    const MensajeContrasena = document.getElementById("mensaje-contrasena");

    AnioActual.textContent = new Date().getFullYear();

// Navegación entre las secciones de Mi cuenta
    const OpcionesCuenta = document.querySelectorAll(".opcion-cuenta[data-seccion]");
    const SeccionesCuenta = document.querySelectorAll(".seccion-cuenta");

    OpcionesCuenta.forEach(function (Opcion) {

        Opcion.addEventListener("click", function (Evento) {

            Evento.preventDefault();

            const SeccionSeleccionada = Opcion.dataset.seccion;

        // Ocultar todas las secciones
            SeccionesCuenta.forEach(function (Seccion) {
                Seccion.style.display = "none";
            });

        // Mostrar solamente la sección seleccionada
            document.getElementById(SeccionSeleccionada).style.display = "block";

        // Actualizar la opción activa del menú
            OpcionesCuenta.forEach(function (Elemento) {
                Elemento.classList.remove("activa");
            });

            Opcion.classList.add("activa");

        // Cerrar formularios de edición al cambiar de sección
            FormularioEdicion.style.display = "none";
            FormularioContrasena.style.display = "none";

            MensajeEdicion.textContent = "";
            MensajeContrasena.textContent = "";

        });

    });

    const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

    if (!Sesion) {
        window.location.href = "login.html";
        return;
    }

    NombreCuenta.textContent = Sesion.nombre;
    document.getElementById("nombre-perfil").textContent = Sesion.nombre;
    CorreoCuenta.textContent = Sesion.correo;
    TelefonoCuenta.textContent = Sesion.telefono;

    // Mostrar acceso de administración solamente al administrador
    if (Sesion.rol === "admin") {
        AccesoAdministracion.style.display = "flex";
        AccesoProductos.style.display = "flex";
    }

// Abrir formulario de edición
    BotonEditar.addEventListener("click", function () {

        EditarNombre.value = Sesion.nombre;
        EditarTelefono.value = Sesion.telefono;

        MensajeEdicion.textContent = "";

        FormularioEdicion.style.display = "block";

    });

// Guardar información actualizada
    BotonGuardar.addEventListener("click", function () {

        const NuevoNombre = EditarNombre.value.trim();
        const NuevoTelefono = EditarTelefono.value.trim();

        if (NuevoNombre === "" || NuevoTelefono === "") {
            MensajeEdicion.textContent = "Completa todos los campos.";
            return;
        }

        const Usuarios = JSON.parse(localStorage.getItem("Usuarios")) || [];

        const IndiceUsuario = Usuarios.findIndex(function (Usuario) {
            return Usuario.id === Sesion.id;
        });

        if (IndiceUsuario === -1) {
            MensajeEdicion.textContent = "No se encontró tu cuenta.";
            return;
        }

    // Actualizar los datos del usuario
        Usuarios[IndiceUsuario].nombre = NuevoNombre;
        Usuarios[IndiceUsuario].telefono = NuevoTelefono;

        localStorage.setItem("Usuarios", JSON.stringify(Usuarios));

    // Actualizar la sesión
        Sesion.nombre = NuevoNombre;
        Sesion.telefono = NuevoTelefono;

        localStorage.setItem("SesionUsuario", JSON.stringify(Sesion));

    // Actualizar la información visible
        NombreCuenta.textContent = NuevoNombre;
        TelefonoCuenta.textContent = NuevoTelefono;

        document.getElementById("nombre-perfil").textContent = NuevoNombre;

        MensajeEdicion.textContent = "¡Información actualizada correctamente!";

        setTimeout(function () {
            FormularioEdicion.style.display = "none";
        }, 1500);

    });

// Cancelar edición
    BotonCancelar.addEventListener("click", function () {

        FormularioEdicion.style.display = "none";
        MensajeEdicion.textContent = "";

    });


// Mostrar formulario para cambiar contraseña
    BotonMostrarContrasena.addEventListener("click", function () {

        FormularioContrasena.style.display = "block";

        ContrasenaActual.value = "";
        NuevaContrasena.value = "";
        ConfirmarNuevaContrasena.value = "";

        MensajeContrasena.textContent = "";

    });

// Guardar nueva contraseña
    BotonGuardarContrasena.addEventListener("click", function () {

        const Actual = ContrasenaActual.value;
        const Nueva = NuevaContrasena.value;
        const Confirmar = ConfirmarNuevaContrasena.value;

        if (Actual === "" || Nueva === "" || Confirmar === "") {
            MensajeContrasena.textContent = "Completa todos los campos.";
            return;
        }

        const Usuarios = JSON.parse(localStorage.getItem("Usuarios")) || [];

        const IndiceUsuario = Usuarios.findIndex(function (Usuario) {
            return Usuario.id === Sesion.id;
        });

        if (IndiceUsuario === -1) {
            MensajeContrasena.textContent = "No se encontró tu cuenta.";
            return;
        }

        if (Usuarios[IndiceUsuario].contrasena !== Actual) {
            MensajeContrasena.textContent = "La contraseña actual es incorrecta.";
            return;
        }

        if (Nueva.length < 6) {
            MensajeContrasena.textContent = "La nueva contraseña debe tener al menos 6 caracteres.";
            return;
        }

        if (Nueva !== Confirmar) {
            MensajeContrasena.textContent = "Las nuevas contraseñas no coinciden.";
            return;
        }

        if (Nueva === Actual) {
            MensajeContrasena.textContent = "La nueva contraseña debe ser diferente.";
            return;
        }

        Usuarios[IndiceUsuario].contrasena = Nueva;

        localStorage.setItem("Usuarios", JSON.stringify(Usuarios));

        MensajeContrasena.textContent = "¡Contraseña actualizada correctamente!";

        ContrasenaActual.value = "";
        NuevaContrasena.value = "";
        ConfirmarNuevaContrasena.value = "";

        setTimeout(function () {
            FormularioContrasena.style.display = "none";
            MensajeContrasena.textContent = "";
        }, 1800);

    });

// Cancelar cambio de contraseña
    BotonCancelarContrasena.addEventListener("click", function () {

        FormularioContrasena.style.display = "none";

        ContrasenaActual.value = "";
        NuevaContrasena.value = "";
        ConfirmarNuevaContrasena.value = "";

        MensajeContrasena.textContent = "";

    });


// Obtener el historial de compras
    const Pedidos = JSON.parse(localStorage.getItem("HistorialPedidos")) || [];

// Filtrar los pedidos del usuario que inició sesión
    const MisPedidos = Pedidos.filter(function (Pedido) {
        return Pedido.usuarioId === Sesion.id;
    });

// Mostrar el historial
    HistorialPedidos.innerHTML = "";

    if (MisPedidos.length === 0) {

        HistorialPedidos.innerHTML = `
            <p class="mensaje-vacio">
                Todavía no tienes compras registradas.
            </p>
        `;

    } else {

        MisPedidos.forEach(function (Pedido) {

            const ElementoPedido = document.createElement("div");

            ElementoPedido.className = "producto-resumen-compra tarjeta-pedido";

            ElementoPedido.innerHTML = `
                <div class="detalles-pedido">

                    <h3>Pedido ${Pedido.numero}</h3>

                    <p>Fecha: ${Pedido.fecha}</p>

                    <p>Productos: ${Pedido.cantidad}</p>

                    <p>Método de pago: ${Pedido.cliente.metodoPago}</p>

                    <div class="productos-pedido"></div>

                </div>

                <div class="total-pedido">
                    <span>Total del pedido</span>
                    <strong>$${Pedido.total.toFixed(2)}</strong>
                </div>
            `;

            const ContenedorProductos = ElementoPedido.querySelector(".productos-pedido");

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
                        <strong>$${(Producto.precio * Producto.cantidad).toFixed(2)}</strong>
                    </div>
                `;

            ContenedorProductos.appendChild(ElementoProducto);

    });

    HistorialPedidos.appendChild(ElementoPedido);

        });

    }

    BotonCerrarSesion.addEventListener("click", function () {

        localStorage.removeItem("SesionUsuario");

        alert("Has cerrado sesión correctamente.");

        window.location.href = "index.html";

    });

});
