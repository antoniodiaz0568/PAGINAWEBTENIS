
const Productos = [
    {
        id: 101,
        nombre: "Air Motion",
        marca: "Nike",
        precio: 1899,
        categoria: "deportivo",
        genero: "hombre",
        oferta: false,
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 102,
        nombre: "Street Classic",
        marca: "Adidas",
        precio: 1599,
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        imagen: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=600"
    },
    {
        id: 103,
        nombre: "Run Flex",
        marca: "Puma",
        precio: 1349,
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
    },
    {
        id: 104,
        nombre: "Urban Wave",
        marca: "Reebok",
        precio: 1499,
        categoria: "urbano",
        genero: "mujer",
        oferta: false,
        imagen: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
    },
    {
        id: 105,
        nombre: "Court Vision",
        marca: "Nike",
        precio: 1749,
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 106,
        nombre: "Cloud Runner",
        marca: "Adidas",
        precio: 1299,
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        imagen: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
    },
    {
        id: 107,
        nombre: "Street Pulse",
        marca: "Puma",
        precio: 1549,
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        imagen: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },
    {
        id: 108,
        nombre: "Classic Move",
        marca: "Reebok",
        precio: 1199,
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    }
];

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

        return CoincideBusqueda && CoincideCategoria && CoincideMarca;
    });

    if (OrdenProductos.value === "menor") {
        ProductosMostrar.sort((a, b) => a.precio - b.precio);
    }

    else if (OrdenProductos.value === "mayor") {
        ProductosMostrar.sort((a, b) => b.precio - a.precio);
    }

    else if (OrdenProductos.value === "nombre") {
        ProductosMostrar.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    Rejilla.innerHTML = "";

    ProductosMostrar.forEach(Producto => {

        Rejilla.innerHTML += `
            <article class="producto">

                <div class="producto-imagen">

                    ${Producto.oferta ? '<span class="etiqueta-oferta">OFERTA</span>' : ''}

                    <img src="${Producto.imagen}" alt="${Producto.nombre}">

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

function AgregarCarrito(IdProducto) {

    let Carrito = JSON.parse(localStorage.getItem("Carrito")) || [];

    const Producto = Productos.find(p => p.id === IdProducto);

    if (!Producto) {
        return;
    }

    const Encontrado = Carrito.find(p => p.id === IdProducto);

    if (Encontrado) {
        Encontrado.cantidad++;
    }

    else {
        Carrito.push({
            id: Producto.id,
            nombre: Producto.nombre,
            marca: Producto.marca,
            precio: Producto.precio,
            imagen: Producto.imagen,
            talla: "Sin seleccionar",
            cantidad: 1
        });
    }

    localStorage.setItem("Carrito", JSON.stringify(Carrito));

    ActualizarContadorCarrito();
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
