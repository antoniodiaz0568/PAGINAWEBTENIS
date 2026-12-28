document.addEventListener("DOMContentLoaded", function () {
    const botonMenu = document.getElementById("botonMenu");
    const navegacion = document.getElementById("navegacion");
    const formularioBusqueda = document.getElementById("formularioBusqueda");
    const campoBusqueda = document.getElementById("campoBusqueda");
    const rejillaProductos = document.getElementById("rejillaProductos");
    const mensajeBusqueda = document.getElementById("mensajeBusqueda");
    const contadorCarrito = document.getElementById("contadorCarrito");
    const anioActual = document.getElementById("anioActual");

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
        let carrito = [];

        try {
            carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        } catch (error) {
            carrito = [];
        }

        const cantidad = carrito.reduce(function (total, producto) {
            return total + Number(producto.cantidad || 0);
        }, 0);

        if (contadorCarrito) {
            contadorCarrito.textContent = cantidad;
        }
    }

    actualizarContadorCarrito();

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
