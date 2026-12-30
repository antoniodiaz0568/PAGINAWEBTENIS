
document.addEventListener("DOMContentLoaded", function () {

    const FormularioRegistro = document.getElementById("formulario-registro");
    const MensajeRegistro = document.getElementById("mensaje-registro");

    const Nombre = document.getElementById("nombre-usuario");
    const Correo = document.getElementById("correo-usuario");
    const Telefono = document.getElementById("telefono-usuario");
    const Contrasena = document.getElementById("contrasena-usuario");
    const ConfirmarContrasena = document.getElementById("confirmar-contrasena");

    const AnioActual = document.getElementById("anio-actual");

    AnioActual.textContent = new Date().getFullYear();

    FormularioRegistro.addEventListener("submit", function (Evento) {

        Evento.preventDefault();

        const Usuarios = JSON.parse(localStorage.getItem("Usuarios")) || [];

        const CorreoIngresado = Correo.value.trim().toLowerCase();

        if (Contrasena.value.length < 6) {
            MensajeRegistro.textContent = "La contraseña debe tener al menos 6 caracteres.";
            return;
        }

        if (Contrasena.value !== ConfirmarContrasena.value) {
            MensajeRegistro.textContent = "Las contraseñas no coinciden.";
            return;
        }

        const UsuarioExistente = Usuarios.find(function (Usuario) {
            return Usuario.correo === CorreoIngresado;
        });

        if (UsuarioExistente) {
            MensajeRegistro.textContent = "Este correo ya está registrado.";
            return;
        }

        const NuevoUsuario = {
            id: Date.now(),
            nombre: Nombre.value.trim(),
            correo: CorreoIngresado,
            telefono: Telefono.value.trim(),
            contrasena: Contrasena.value
        };

        Usuarios.push(NuevoUsuario);

        localStorage.setItem("Usuarios", JSON.stringify(Usuarios));

        MensajeRegistro.textContent = "¡Cuenta creada correctamente!";

        FormularioRegistro.reset();

        setTimeout(function () {
            window.location.href = "login.html";
        }, 1500);

    });

});
