
document.addEventListener("DOMContentLoaded", function () {

    const EnlaceCuenta = document.getElementById("enlace-cuenta");

    if (EnlaceCuenta) {

        const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

        if (Sesion) {
            EnlaceCuenta.textContent = "Mi cuenta";
            EnlaceCuenta.href = "cuenta.html";
        } else {
            EnlaceCuenta.textContent = "Iniciar sesión";
            EnlaceCuenta.href = "login.html";
        }

    }

});
