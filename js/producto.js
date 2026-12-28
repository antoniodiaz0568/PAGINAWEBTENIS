
const Productos = [
    {
        id: 101,
        nombre: "Air Motion",
        marca: "Nike",
        precio: 1899,
        descripcion: "Tenis deportivos diseñados para brindar comodidad, estabilidad y estilo en tus actividades diarias.",
        imagenes: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&h=900&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&h=700&fit=crop"
        ]
    },
    {
        id: 102,
        nombre: "Street Classic",
        marca: "Adidas",
        precio: 1599,
        descripcion: "Un diseño urbano y versátil que combina fácilmente con diferentes estilos de ropa.",
        imagenes: [
            "https://images.unsplash.com/photo-1520256862855-398228c41684?w=900",
            "https://images.unsplash.com/photo-1520256862855-398228c41684?w=700&h=700&fit=crop",
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
        ]
    },
    {
        id: 103,
        nombre: "Run Flex",
        marca: "Puma",
        precio: 1349,
        descripcion: "Tenis ligeros y cómodos, ideales para caminar, entrenar y realizar actividades deportivas.",
        imagenes: [
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
        ]
    },
    {
        id: 104,
        nombre: "Urban Wave",
        marca: "Reebok",
        precio: 1499,
        descripcion: "Un modelo urbano con un diseño moderno para complementar tu estilo cotidiano.",
        imagenes: [
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900",
            "https://images.unsplash.com/photo-1520256862855-398228c41684?w=700",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
        ]
    },
    {
        id: 105,
        nombre: "Court Vision",
        marca: "Nike",
        precio: 1749,
        descripcion: "Inspirados en el estilo clásico de las canchas, con una apariencia deportiva y casual.",
        imagenes: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700",
            "https://images.unsplash.com/photo-1520256862855-398228c41684?w=700"
        ]
    },
    {
        id: 106,
        nombre: "Cloud Runner",
        marca: "Adidas",
        precio: 1299,
        descripcion: "Diseñados para ofrecer comodidad y ligereza durante tus recorridos y actividades diarias.",
        imagenes: [
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700",
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
        ]
    },
    {
        id: 107,
        nombre: "Street Pulse",
        marca: "Puma",
        precio: 1549,
        descripcion: "Tenis de estilo urbano para quienes buscan comodidad y personalidad en cada paso.",
        imagenes: [
            "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=900",
            "https://images.unsplash.com/photo-1520256862855-398228c41684?w=700",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
        ]
    },
    {
        id: 108,
        nombre: "Classic Move",
        marca: "Reebok",
        precio: 1199,
        descripcion: "Un modelo versátil que combina un estilo clásico con comodidad para el uso diario.",
        imagenes: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
        ]
    }
];

const Parametros = new URLSearchParams(window.location.search);
const IdProducto = Number(Parametros.get("id"));

const Producto = Productos.find(p => p.id === IdProducto);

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
