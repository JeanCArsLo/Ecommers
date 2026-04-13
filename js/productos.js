// 1. Tu base de datos de productos (Array de Objetos)
const productos = [
    {
        id: 1,
        nombre: "Sneakers Urban",
        precio: 89.99,
        imagen: "https://via.placeholder.com/250x300"
    },
    {
        id: 2,
        nombre: "Gorra Minimalist",
        precio: 25.00,
        imagen: "https://via.placeholder.com/250x300"
    },
    {
        id: 3,
        nombre: "Chaqueta Denim",
        precio: 120.00,
        imagen: "https://via.placeholder.com/250x300"
    },
    {
        id: 4,
        nombre: "Reloj Classic",
        precio: 150.00,
        imagen: "https://via.placeholder.com/250x300"
    }
];

// 2. Seleccionar el contenedor del HTML
const contenedor = document.getElementById('grid-productos');

// 3. Función para renderizar los productos
function mostrarProductos() {
    // Limpiamos el contenedor por si acaso
    contenedor.innerHTML = "";

    // Recorremos el array de productos
    productos.forEach(producto => {
        // Creamos el div de la tarjeta
        const card = document.createElement('div');
        card.classList.add('product-card');

        // Insertamos el contenido usando Template Literals (las comillas invertidas ``)
        card.innerHTML = `
            <div class="product-img" style="background-image: url('${producto.imagen}')"></div>
            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p class="price">$${producto.precio.toFixed(2)}</p>
                <button class="btn-add" onclick="agregarAlCarrito(${producto.id})">
                    Añadir al carrito
                </button>
            </div>
        `;

        // Agregamos la tarjeta al contenedor principal
        contenedor.appendChild(card);
    });
}

// Función básica para probar el botón (luego puedes hacerla real)
function agregarAlCarrito(id) {
    const prod = productos.find(p => p.id === id);
    alert(`¡Agregaste ${prod.nombre} al carrito!`);
}

// Ejecutamos la función al cargar la página
mostrarProductos();