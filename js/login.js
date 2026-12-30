
document.addEventListener("DOMContentLoaded", function () {

    const FormularioLogin = document.getElementById("formulario-login");
    const Correo = document.getElementById("correo-login");
    const Contrasena = document.getElementById("contrasena-login");
    const MensajeLogin = document.getElementById("mensaje-login");
    const AnioActual = document.getElementById("anio-actual");

    AnioActual.textContent = new Date().getFullYear();

    FormularioLogin.addEventListener("submit", function (Evento) {

        Evento.preventDefault();

        const CorreoIngresado = Correo.value.trim().toLowerCase();
        const ContrasenaIngresada = Contrasena.value;

        // ACCESO DE ADMINISTRADOR
        if (CorreoIngresado === "admin" && ContrasenaIngresada === "admin123") {

            const SesionAdmin = {
                id: "admin",
                nombre: "Administrador",
                correo: "admin",
                telefono: "",
                rol: "admin"
            };

            localStorage.setItem("SesionUsuario", JSON.stringify(SesionAdmin));

            MensajeLogin.textContent = "¡Bienvenido administrador!";

            setTimeout(function () {
                window.location.href = "admin-pedidos.html";
            }, 1000);

            return;
        }

        // ACCESO DE CLIENTES
        const Usuarios = JSON.parse(localStorage.getItem("Usuarios")) || [];

        const UsuarioEncontrado = Usuarios.find(function (Usuario) {
            return Usuario.correo === CorreoIngresado &&
                Usuario.contrasena === ContrasenaIngresada;
        });

        if (!UsuarioEncontrado) {
            MensajeLogin.textContent = "Correo o contraseña incorrectos.";
            return;
        }

        const Sesion = {
            id: UsuarioEncontrado.id,
            nombre: UsuarioEncontrado.nombre,
            correo: UsuarioEncontrado.correo,
            telefono: UsuarioEncontrado.telefono,
            rol: "cliente"
        };

        localStorage.setItem("SesionUsuario", JSON.stringify(Sesion));

        MensajeLogin.textContent = "¡Bienvenido! Iniciando sesión...";

        setTimeout(function () {
            window.location.href = "cuenta.html";
        }, 1000);

    });

});
