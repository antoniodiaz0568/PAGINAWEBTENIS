
document.addEventListener("DOMContentLoaded", function () {

    const Productos = ObtenerProductos();

    const Parametros = new URLSearchParams(window.location.search);
    const IdProducto = Number(Parametros.get("id"));

    const Producto = Productos.find(p =>
        p.id === IdProducto && p.activo !== false
    );

    const ImagenPrincipal = document.getElementById("imagen-principal");
    const Miniaturas = document.getElementById("miniaturas-producto");
    const OpcionesTallas = document.getElementById("opciones-tallas");
    const TxtCantidad = document.getElementById("cantidad-producto");

    let TallaSeleccionada = null;

    function MostrarProducto() {

        if (!Producto) {
            document.querySelector(".detalle-producto").innerHTML =
                "<h2>Producto no encontrado</h2><a href='catalogo.html'>Volver al catálogo</a>";
            return;
        }

        document.title = Producto.nombre + " | ROYAL SNEAKERS";

        document.getElementById("nombre-ruta").textContent = Producto.nombre;
        document.getElementById("marca-producto").textContent = Producto.marca;
        document.getElementById("nombre-producto").textContent = Producto.nombre;

        document.getElementById("precio-producto").textContent =
            "$" + Producto.precio.toLocaleString("es-MX", {
                minimumFractionDigits: 2
            });

        document.getElementById("descripcion-producto").textContent =
            Producto.descripcion;

        ImagenPrincipal.src = Producto.imagenes[0];

        Miniaturas.innerHTML = "";

        Producto.imagenes.forEach((Imagen, Indice) => {

            const Miniatura = document.createElement("img");

            Miniatura.src = Imagen;
            Miniatura.alt = Producto.nombre + " vista " + (Indice + 1);

            if (Indice === 0) {
                Miniatura.classList.add("miniatura-activa");
            }

            Miniatura.addEventListener("click", () => {

                ImagenPrincipal.src = Imagen;

                document.querySelectorAll(".miniaturas-producto img").forEach(
                    Img => Img.classList.remove("miniatura-activa")
                );

                Miniatura.classList.add("miniatura-activa");
            });

            Miniaturas.appendChild(Miniatura);
        });

        const Tallas = [
            "25", "25.5", "26", "26.5",
            "27", "27.5", "28", "28.5", "29"
        ];

        Tallas.forEach(Talla => {

            const Boton = document.createElement("button");

            Boton.type = "button";
            Boton.textContent = Talla;
            Boton.classList.add("boton-talla");

            Boton.addEventListener("click", () => {

                TallaSeleccionada = Talla;

                document.querySelectorAll(".boton-talla").forEach(
                    B => B.classList.remove("talla-seleccionada")
                );

                Boton.classList.add("talla-seleccionada");

                document.getElementById("mensaje-talla").textContent =
                    "Talla seleccionada: " + Talla;
            });

            OpcionesTallas.appendChild(Boton);
        });
    }

    document.getElementById("restar-cantidad").addEventListener("click", () => {

        let Cantidad = Number(TxtCantidad.value);

        if (Cantidad > 1) {
            TxtCantidad.value = Cantidad - 1;
        }
    });

    document.getElementById("sumar-cantidad").addEventListener("click", () => {

        let Cantidad = Number(TxtCantidad.value);

        if (Cantidad < 10) {
            TxtCantidad.value = Cantidad + 1;
        }
    });

    TxtCantidad.addEventListener("change", () => {

        let Cantidad = Number(TxtCantidad.value);

        if (!Number.isInteger(Cantidad) || Cantidad < 1) {
            Cantidad = 1;
        }

        if (Cantidad > 10) {
            Cantidad = 10;
        }

        TxtCantidad.value = Cantidad;
    });

    document.getElementById("agregar-carrito").addEventListener("click", () => {

        if (!Producto) {
            return;
        }

        if (!TallaSeleccionada) {
            document.getElementById("mensaje-talla").textContent =
                "Primero debes seleccionar una talla.";

            return;
        }

        const Cantidad = Number(TxtCantidad.value);

        let Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

        const Encontrado = Carrito.find(p =>
            p.id === Producto.id && p.talla === TallaSeleccionada
        );

        if (Encontrado) {
            Encontrado.cantidad += Cantidad;
        }

        else {
            Carrito.push({
                id: Producto.id,
                nombre: Producto.nombre,
                marca: Producto.marca,
                precio: Producto.precio,
                imagen: Producto.imagenes[0],
                talla: TallaSeleccionada,
                cantidad: Cantidad
            });
        }

        localStorage.setItem("Carrito", JSON.stringify(Carrito));

        ActualizarContadorCarrito();

        document.getElementById("mensaje-carrito").textContent =
            "¡Producto agregado al carrito!";
    });

    function ActualizarContadorCarrito() {

        const Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

        const Cantidad = Carrito.reduce(
            (Total, Producto) => Total + Producto.cantidad,
            0
        );

        document.getElementById("contador-carrito").textContent = Cantidad;
    }

    document.getElementById("anio-actual").textContent =
        new Date().getFullYear();

    MostrarProducto();
    ActualizarContadorCarrito();

});
