
const ProductosIniciales = [
    {
        id: 101,
        nombre: "Air Motion",
        marca: "Nike",
        precio: 1899,
        categoria: "deportivo",
        genero: "hombre",
        oferta: false,
        activo: true,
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
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        activo: true,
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
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        activo: true,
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
        categoria: "urbano",
        genero: "mujer",
        oferta: false,
        activo: true,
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
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        activo: true,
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
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        activo: true,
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
        categoria: "urbano",
        genero: "hombre",
        oferta: false,
        activo: true,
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
        categoria: "deportivo",
        genero: "mujer",
        oferta: true,
        activo: true,
        descripcion: "Un modelo versátil que combina un estilo clásico con comodidad para el uso diario.",
        imagenes: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
        ]
    }
];

function ObtenerProductos() {

    const ProductosGuardados = localStorage.getItem("Productos");

    if (ProductosGuardados) {
        return JSON.parse(ProductosGuardados);
    }

    localStorage.setItem(
        "Productos",
        JSON.stringify(ProductosIniciales)
    );

    return ProductosIniciales;
}
