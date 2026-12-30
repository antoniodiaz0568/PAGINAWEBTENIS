
document.addEventListener("DOMContentLoaded", function () {
    const botonMenu = document.getElementById("botonMenu");
    const navegacion = document.getElementById("navegacion");
    const formularioBusqueda = document.getElementById("formularioBusqueda");
    const campoBusqueda = document.getElementById("campoBusqueda");
    const rejillaProductos = document.getElementById("rejillaProductos");
    const mensajeBusqueda = document.getElementById("mensajeBusqueda");
    const contadorCarrito = document.getElementById("contadorCarrito");
    const anioActual = document.getElementById("anioActual");
    const enlaceCuenta = document.getElementById("enlace-cuenta");

    if (anioActual) {
        anioActual.textContent = new Date().getFullYear();
    }

    if (botonMenu && navegacion) {
        botonMenu.addEventListener("click", function () {
            const menuAbierto = navegacion.classList.toggle("abierto");
            botonMenu.setAttribute("aria-expanded", menuAbierto);
        });
    }

    function actualizarContadorCarrito() {
        const Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

        const Total = Carrito.reduce(
            (Suma, Producto) => Suma + Producto.cantidad,
            0
        );

        if (contadorCarrito) {
            contadorCarrito.textContent = Total;
        }
    }

    actualizarContadorCarrito();

    function actualizarEnlaceCuenta() {
        const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

        if (enlaceCuenta) {
            if (Sesion) {
                enlaceCuenta.href = "cuenta.html";
                enlaceCuenta.setAttribute("aria-label", "Mi cuenta");
                enlaceCuenta.setAttribute("title", "Mi cuenta");
            } else {
                enlaceCuenta.href = "login.html";
                enlaceCuenta.setAttribute("aria-label", "Iniciar sesión");
                enlaceCuenta.setAttribute("title", "Iniciar sesión");
            }
        }
    }

    actualizarEnlaceCuenta();

    if (formularioBusqueda && campoBusqueda && rejillaProductos) {
        formularioBusqueda.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const busqueda = campoBusqueda.value.trim().toLowerCase();
            const productos = rejillaProductos.querySelectorAll(".producto");
            let encontrados = 0;

            productos.forEach(function (producto) {
                const nombre = (producto.dataset.nombre || "").toLowerCase();
                const marca = (producto.dataset.marca || "").toLowerCase();
                const coincide = nombre.includes(busqueda) || marca.includes(busqueda);

                producto.style.display = coincide ? "" : "none";

                if (coincide) {
                    encontrados++;
                }
            });

            if (mensajeBusqueda) {
                if (busqueda === "") {
                    mensajeBusqueda.textContent = "";
                } else if (encontrados === 0) {
                    mensajeBusqueda.textContent = "No se encontraron productos destacados con esa búsqueda.";
                } else {
                    mensajeBusqueda.textContent = "Se encontraron " + encontrados + " producto(s) destacado(s).";
                }
            }
        });
    }
});
