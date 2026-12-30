
document.addEventListener("DOMContentLoaded", function () {

    const Productos = ObtenerProductos();

    const Rejilla = document.getElementById("rejilla-catalogo");
    const TxtBuscar = document.getElementById("buscar-producto");
    const FiltroCategoria = document.getElementById("filtro-categoria");
    const FiltroMarca = document.getElementById("filtro-marca");
    const OrdenProductos = document.getElementById("orden-productos");
    const CantidadProductos = document.getElementById("cantidad-productos");
    const SinProductos = document.getElementById("sin-productos");

    function MostrarProductos() {

        let ProductosMostrar = [...Productos];

        const Buscar = TxtBuscar.value.toLowerCase().trim();
        const Categoria = FiltroCategoria.value;
        const Marca = FiltroMarca.value;

        ProductosMostrar = ProductosMostrar.filter(Producto => {

            const CoincideBusqueda =
                Producto.nombre.toLowerCase().includes(Buscar) ||
                Producto.marca.toLowerCase().includes(Buscar);

            const CoincideCategoria =
                Categoria === "todas" ||
                Producto.categoria === Categoria ||
                Producto.genero === Categoria ||
                (Categoria === "ofertas" && Producto.oferta);

            const CoincideMarca =
                Marca === "todas" ||
                Producto.marca.toLowerCase() === Marca;

            return CoincideBusqueda &&
                CoincideCategoria &&
                CoincideMarca &&
                Producto.activo !== false;
        });

        if (OrdenProductos.value === "menor") {
            ProductosMostrar.sort((a, b) => a.precio - b.precio);
        }

        else if (OrdenProductos.value === "mayor") {
            ProductosMostrar.sort((a, b) => b.precio - a.precio);
        }

        else if (OrdenProductos.value === "nombre") {
            ProductosMostrar.sort((a, b) =>
                a.nombre.localeCompare(b.nombre)
            );
        }

        Rejilla.innerHTML = "";

        ProductosMostrar.forEach(Producto => {

            Rejilla.innerHTML += `
                <article class="producto">

                    <div class="producto-imagen">

                        ${Producto.oferta ? '<span class="etiqueta-oferta">OFERTA</span>' : ''}

                        <img src="${Producto.imagenes[0]}" alt="${Producto.nombre}">

                    </div>

                    <div class="producto-info">

                        <span class="producto-marca">${Producto.marca}</span>

                        <h3>${Producto.nombre}</h3>

                        <p class="producto-precio">
                            $${Producto.precio.toLocaleString("es-MX", {
                                minimumFractionDigits: 2
                            })}
                        </p>

                        <button class="boton-producto"
                            onclick="window.location.href='producto.html?id=${Producto.id}'">
                            Ver detalles
                        </button>

                    </div>

                </article>
            `;
        });

        CantidadProductos.textContent =
            `Mostrando ${ProductosMostrar.length} productos`;

        SinProductos.hidden = ProductosMostrar.length !== 0;
    }

    function ActualizarContadorCarrito() {

        const Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

        const Cantidad = Carrito.reduce(
            (Total, Producto) => Total + Producto.cantidad,
            0
        );

        document.getElementById("contador-carrito").textContent = Cantidad;
    }

    TxtBuscar.addEventListener("input", MostrarProductos);
    FiltroCategoria.addEventListener("change", MostrarProductos);
    FiltroMarca.addEventListener("change", MostrarProductos);
    OrdenProductos.addEventListener("change", MostrarProductos);

    document.getElementById("limpiar-filtros").addEventListener("click", () => {

        TxtBuscar.value = "";
        FiltroCategoria.value = "todas";
        FiltroMarca.value = "todas";
        OrdenProductos.value = "destacados";

        MostrarProductos();
    });

    const Parametros = new URLSearchParams(window.location.search);
    const CategoriaInicial = Parametros.get("categoria");

    if (CategoriaInicial) {
        FiltroCategoria.value = CategoriaInicial;
    }

    document.getElementById("anio-actual").textContent =
        new Date().getFullYear();

    ActualizarContadorCarrito();
    MostrarProductos();

});
