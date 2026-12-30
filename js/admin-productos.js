
document.addEventListener("DOMContentLoaded", function () {

    // VERIFICAR ADMINISTRADOR

    const Sesion = JSON.parse(localStorage.getItem("SesionUsuario"));

    if (!Sesion || Sesion.rol !== "admin") {
        window.location.href = "login.html";
        return;
    }

    // ELEMENTOS

    const BotonNuevoProducto = document.getElementById("nuevo-producto");
    const FormularioProducto = document.getElementById("formulario-admin-producto");
    const Formulario = document.getElementById("form-producto");
    const BotonCancelar = document.getElementById("cancelar-producto");

    const ContenedorImagenes = document.getElementById("contenedor-imagenes-producto");
    const BotonAgregarImagen = document.getElementById("agregar-imagen");
    const MensajeImagenes = document.getElementById("mensaje-imagenes");

    const ContenedorProductos = document.getElementById("contenedor-admin-productos");

    let Productos = ObtenerProductos();

    // GUARDAR PRODUCTOS

    function GuardarProductos() {

        localStorage.setItem("Productos", JSON.stringify(Productos));

    }

    // MOSTRAR PRODUCTOS

    function MostrarProductos() {

        ContenedorProductos.innerHTML = "";

        if (Productos.length === 0) {

            ContenedorProductos.innerHTML =
                "<p>No hay productos registrados.</p>";

            return;
        }

        Productos.forEach(Producto => {

            const Tarjeta = document.createElement("article");

            Tarjeta.classList.add("producto-admin");

            const Estado = Producto.activo !== false
                ? "Activo"
                : "Desactivado";

            Tarjeta.innerHTML = `
                <div class="producto-admin-imagen">
                    <img src="${Producto.imagenes[0]}" alt="${Producto.nombre}">
                </div>

                <div class="producto-admin-info">

                    <span>${Producto.marca}</span>

                    <h3>${Producto.nombre}</h3>

                    <p>
                        Precio: $${Producto.precio.toLocaleString("es-MX", {
                            minimumFractionDigits: 2
                        })}
                    </p>

                    <p>Estado: ${Estado}</p>

                    <div class="acciones-producto-admin">

                        <button type="button" class="editar-producto" data-id="${Producto.id}">
                            Editar
                        </button>

                        <button type="button" class="cambiar-estado-producto" data-id="${Producto.id}">
                            ${Producto.activo !== false ? "Desactivar" : "Activar"}
                        </button>

                        <button type="button" class="eliminar-producto" data-id="${Producto.id}">
                            Eliminar
                        </button>

                    </div>

                </div>
            `;

            ContenedorProductos.appendChild(Tarjeta);

        });

    }

    // LIMPIAR CAMPOS DE IMAGEN

    function ReiniciarImagenes() {

        ContenedorImagenes.innerHTML = `
            <div class="campo-imagen-producto">

                <input
                    type="url"
                    class="producto-imagen"
                    placeholder="URL de la imagen 1"
                    required
                >

                <button
                    type="button"
                    class="eliminar-imagen"
                    disabled
                >
                    Quitar
                </button>

            </div>
        `;

        ActualizarImagenes();

    }

    // MOSTRAR FORMULARIO NUEVO

    BotonNuevoProducto.addEventListener("click", function () {

        Formulario.reset();

        document.getElementById("producto-id").value = "";

        ReiniciarImagenes();

        document.getElementById("titulo-formulario-producto").textContent =
            "Nuevo producto";

        FormularioProducto.style.display = "block";

        FormularioProducto.scrollIntoView({
            behavior: "smooth"
        });

    });

    // CANCELAR FORMULARIO

    BotonCancelar.addEventListener("click", function () {

        Formulario.reset();

        FormularioProducto.style.display = "none";

    });

    // ACTUALIZAR CAMPOS DE IMAGEN

    function ActualizarImagenes() {

        const CamposImagenes =
            ContenedorImagenes.querySelectorAll(".campo-imagen-producto");

        CamposImagenes.forEach((Campo, Indice) => {

            const Input = Campo.querySelector(".producto-imagen");
            const BotonEliminar = Campo.querySelector(".eliminar-imagen");

            Input.placeholder = "URL de la imagen " + (Indice + 1);

            BotonEliminar.disabled = CamposImagenes.length === 1;

        });

        BotonAgregarImagen.disabled = CamposImagenes.length >= 5;

        MensajeImagenes.textContent =
            "Imágenes agregadas: " + CamposImagenes.length + " de 5.";

    }

    // AGREGAR IMAGEN

    BotonAgregarImagen.addEventListener("click", function () {

        const CamposImagenes =
            ContenedorImagenes.querySelectorAll(".campo-imagen-producto");

        if (CamposImagenes.length >= 5) {
            return;
        }

        const Campo = document.createElement("div");

        Campo.classList.add("campo-imagen-producto");

        Campo.innerHTML = `
            <input
                type="url"
                class="producto-imagen"
                placeholder="URL de la imagen"
                required
            >

            <button
                type="button"
                class="eliminar-imagen"
            >
                Quitar
            </button>
        `;

        ContenedorImagenes.appendChild(Campo);

        ActualizarImagenes();

    });

    // ELIMINAR CAMPO DE IMAGEN

    ContenedorImagenes.addEventListener("click", function (Evento) {

        if (Evento.target.classList.contains("eliminar-imagen")) {

            const CamposImagenes =
                ContenedorImagenes.querySelectorAll(".campo-imagen-producto");

            if (CamposImagenes.length > 1) {

                Evento.target.closest(".campo-imagen-producto").remove();

                ActualizarImagenes();

            }

        }

    });

    // EDITAR PRODUCTO

    function EditarProducto(IdProducto) {

        const Producto = Productos.find(p => p.id === IdProducto);

        if (!Producto) {
            return;
        }

        Formulario.reset();

        document.getElementById("producto-id").value = Producto.id;
        document.getElementById("producto-nombre").value = Producto.nombre;
        document.getElementById("producto-marca").value = Producto.marca;
        document.getElementById("producto-precio").value = Producto.precio;
        document.getElementById("producto-categoria").value = Producto.categoria;
        document.getElementById("producto-genero").value = Producto.genero;
        document.getElementById("producto-descripcion").value = Producto.descripcion;

        ContenedorImagenes.innerHTML = "";

        Producto.imagenes.forEach((Imagen, Indice) => {

            const Campo = document.createElement("div");

            Campo.classList.add("campo-imagen-producto");

            Campo.innerHTML = `
                <input
                    type="url"
                    class="producto-imagen"
                    placeholder="URL de la imagen ${Indice + 1}"
                    required
                >

                <button
                    type="button"
                    class="eliminar-imagen"
                >
                    Quitar
                </button>
            `;

            Campo.querySelector(".producto-imagen").value = Imagen;

            ContenedorImagenes.appendChild(Campo);

        });

        document.getElementById("titulo-formulario-producto").textContent =
            "Editar producto";

        ActualizarImagenes();

        FormularioProducto.style.display = "block";

        FormularioProducto.scrollIntoView({
            behavior: "smooth"
        });

    }

    // GUARDAR PRODUCTO NUEVO O EDITADO

    Formulario.addEventListener("submit", function (Evento) {

        Evento.preventDefault();

        const Id = document.getElementById("producto-id").value;

        const Nombre = document.getElementById("producto-nombre").value.trim();
        const Marca = document.getElementById("producto-marca").value;
        const Precio = Number(document.getElementById("producto-precio").value);
        const Categoria = document.getElementById("producto-categoria").value;
        const Genero = document.getElementById("producto-genero").value;
        const Descripcion = document.getElementById("producto-descripcion").value.trim();

        const Imagenes = Array.from(
            ContenedorImagenes.querySelectorAll(".producto-imagen")
        ).map(Input => Input.value.trim());

        if (!Nombre || !Marca || !Precio || !Categoria || !Genero || !Descripcion) {

            alert("Completa todos los campos del producto.");

            return;
        }

        if (Precio <= 0 || !Number.isFinite(Precio)) {

            alert("Ingresa un precio válido.");

            return;
        }

        if (Imagenes.length < 1 || Imagenes.length > 5 ||
            Imagenes.some(Imagen => !Imagen)) {

            alert("Agrega entre 1 y 5 imágenes válidas.");

            return;
        }

        if (Id) {

            const Indice = Productos.findIndex(p => p.id === Number(Id));

            if (Indice === -1) {
                return;
            }

            Productos[Indice] = {
                ...Productos[Indice],
                nombre: Nombre,
                marca: Marca,
                precio: Precio,
                categoria: Categoria,
                genero: Genero,
                descripcion: Descripcion,
                imagenes: Imagenes
            };

            alert("Producto actualizado correctamente.");

        }

        else {

            const NuevoId = Productos.length > 0
                ? Math.max(...Productos.map(p => p.id)) + 1
                : 101;

            const NuevoProducto = {

                id: NuevoId,
                nombre: Nombre,
                marca: Marca,
                precio: Precio,
                categoria: Categoria,
                genero: Genero,
                oferta: false,
                activo: true,
                descripcion: Descripcion,
                imagenes: Imagenes

            };

            Productos.push(NuevoProducto);

            alert("Producto registrado correctamente.");

        }

        GuardarProductos();

        MostrarProductos();

        Formulario.reset();

        FormularioProducto.style.display = "none";

    });

    // ACCIONES DEL LISTADO

    ContenedorProductos.addEventListener("click", function (Evento) {

        const IdProducto = Number(Evento.target.dataset.id);

        if (!IdProducto) {
            return;
        }

        // EDITAR

        if (Evento.target.classList.contains("editar-producto")) {

            EditarProducto(IdProducto);

        }

        // ACTIVAR O DESACTIVAR

        else if (Evento.target.classList.contains("cambiar-estado-producto")) {

            const Producto = Productos.find(p => p.id === IdProducto);

            if (!Producto) {
                return;
            }

            Producto.activo = Producto.activo === false;

            GuardarProductos();

            MostrarProductos();

        }

        // ELIMINAR

        else if (Evento.target.classList.contains("eliminar-producto")) {

            const Producto = Productos.find(p => p.id === IdProducto);

            if (!Producto) {
                return;
            }

            const Confirmar = confirm(
                "¿Estás seguro de eliminar el producto " + Producto.nombre + "?"
            );

            if (Confirmar) {

                Productos = Productos.filter(p => p.id !== IdProducto);

                GuardarProductos();

                MostrarProductos();

                alert("Producto eliminado correctamente.");

            }

        }

    });

    // INICIAR ADMINISTRACIÓN

    ActualizarImagenes();

    MostrarProductos();

});
