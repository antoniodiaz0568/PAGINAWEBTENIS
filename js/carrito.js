
document.addEventListener("DOMContentLoaded", function () {

    const productosCarrito = document.getElementById("productos-carrito");
    const contadorCarrito = document.getElementById("contador-carrito");
    const cantidadResumen = document.getElementById("cantidad-resumen");
    const subtotalCarrito = document.getElementById("subtotal-carrito");
    const totalCarrito = document.getElementById("total-carrito");
    const botonVaciar = document.getElementById("vaciar-carrito");
    const botonComprar = document.getElementById("continuar-compra");
    const anioActual = document.getElementById("anioActual");

    let Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

    if (anioActual) {
        anioActual.textContent = new Date().getFullYear();
    }

    function GuardarCarrito() {
        localStorage.setItem("Carrito", JSON.stringify(Carrito));
    }

    function ActualizarCarrito() {

        productosCarrito.innerHTML = "";

        let CantidadTotal = 0;
        let Subtotal = 0;

        if (Carrito.length === 0) {

            productosCarrito.innerHTML = `
                <div class="carrito-vacio">
                    <h3>Tu carrito está vacío</h3>
                    <p>¡Explora nuestro catálogo y encuentra tus próximos tenis favoritos!</p>
                    <a href="catalogo.html" class="boton-comprar">
                        Ir al catálogo
                    </a>
                </div>
            `;

        } else {

            Carrito.forEach(function (Producto, Indice) {

                const TotalProducto = Producto.precio * Producto.cantidad;

                CantidadTotal += Producto.cantidad;
                Subtotal += TotalProducto;

                const ElementoProducto = document.createElement("div");

                ElementoProducto.className = "producto-carrito";

                ElementoProducto.innerHTML = `
                    <div class="informacion-producto-carrito">

                        <div class="imagen-carrito">
                            <img
                                src="${Producto.imagen || "img/sin-imagen.png"}"
                                alt="${Producto.nombre}"
                                onerror="this.src='img/sin-imagen.png'"
                            >
                        </div>

                        <div class="datos-producto-carrito">
                            <h3>${Producto.nombre}</h3>
                            <p>${Producto.marca}</p>
                            <p>Talla: ${Producto.talla}</p>
                            <p>Precio: $${Producto.precio.toFixed(2)}</p>
                        </div>

                    </div>

                    <div class="controles-carrito">

                        <div class="control-cantidad-carrito">
                            <button type="button" class="restar-carrito" data-indice="${Indice}">−</button>
                            <span>${Producto.cantidad}</span>
                            <button type="button" class="sumar-carrito" data-indice="${Indice}">+</button>
                        </div>

                        <strong>$${TotalProducto.toFixed(2)}</strong>

                        <button type="button" class="eliminar-carrito" data-indice="${Indice}">
                            Eliminar
                        </button>

                    </div>
                `;

                productosCarrito.appendChild(ElementoProducto);

            });

        }

        if (contadorCarrito) {
            contadorCarrito.textContent = CantidadTotal;
        }

        cantidadResumen.textContent = CantidadTotal;
        subtotalCarrito.textContent = "$" + Subtotal.toFixed(2);
        totalCarrito.textContent = "$" + Subtotal.toFixed(2);

        GuardarCarrito();

    }

    productosCarrito.addEventListener("click", function (evento) {

        const Indice = Number(evento.target.dataset.indice);

        if (evento.target.classList.contains("sumar-carrito")) {

            Carrito[Indice].cantidad++;

        } else if (evento.target.classList.contains("restar-carrito")) {

            if (Carrito[Indice].cantidad > 1) {
                Carrito[Indice].cantidad--;
            }

        } else if (evento.target.classList.contains("eliminar-carrito")) {

            Carrito.splice(Indice, 1);

        } else {
            return;
        }

        ActualizarCarrito();

    });

    botonVaciar.addEventListener("click", function () {

        if (Carrito.length > 0) {

            const Confirmar = confirm("¿Estás seguro de que deseas vaciar el carrito?");

            if (Confirmar) {
                Carrito = [];
                ActualizarCarrito();
            }

        }

    });

    botonComprar.addEventListener("click", function () {

        if (Carrito.length === 0) {
            alert("Tu carrito está vacío.");
        } else {
            alert("¡Perfecto! Vamos a continuar con tu compra.");
        }

    });

    ActualizarCarrito();

});
