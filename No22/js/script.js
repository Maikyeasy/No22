// ---------- MENÚ DE HAMBURGUESA ----------
// Muestra u oculta el menú (solo se ve en móvil)
function alternarMenu() {
    document.getElementById("menu-principal").classList.toggle("abierto");
}

// ---------- PRODUCTOS EN FORMATO JSON ----------
var productos = JSON.parse(localStorage.getItem("productos"));

if (productos == null) {
    productos = [
        { "nombre": "Polo Camuflaje Rosa", 
            "precio": 59, 
            "imagen": "./img/pink-camo-polo.jpg" },
        { "nombre": "Botas de Ante No.22", 
            "precio": 129, 
            "imagen": "./img/suede-boot.jpg" },
        { "nombre": "Camiseta Raglán Roja", 
            "precio": 39, 
            "imagen": "./img/red-raglan-tshirt.jpg" },
        { "nombre": "Polo Blanco No.22", 
            "precio": 59, 
            "imagen": "./img/white-polo.jpg" },
        { "nombre": "Bolso de Cuadros No.22", 
            "precio": 99, 
            "imagen": "./img/plaid-bag.jpg" }
    ];
}

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrar();
}

// READ: mostrar los productos
function mostrar() {
    var todos = "";

    for (let i = 0; i < productos.length; i++) {
        todos += `
            <article class="tarjeta-producto">
                <div class="foto-producto">
                    <img src="${productos[i].imagen}" alt="${productos[i].nombre}">
                </div>
                <h3 class="nombre-producto">${productos[i].nombre}</h3>
                <p class="precio-producto">${productos[i].precio} €</p>
                <div class="acciones-producto">
                    <button class="boton" onclick="modificar(${i})">Editar</button>
                    <button class="boton" onclick="eliminar(${i})">Eliminar</button>
                </div>
            </article>
        `;
    }

    document.getElementById("lista-productos").innerHTML = todos;
}

// CREATE: añadir un producto
function anadir() {
    var nombre = document.getElementById("nombre-producto").value;
    var precio = document.getElementById("precio-producto").value;
    var imagen = document.getElementById("imagen-producto").value;

    if (nombre == "" || precio == "" || imagen == "") {
        alert("Faltan datos");
        return;
    }

    productos.push({ "nombre": nombre, "precio": Number(precio), "imagen": imagen });
    document.getElementById("formulario-producto").reset();
    guardar();
}

// UPDATE: modificar un producto
function modificar(i) {
    var nombre = prompt("Nuevo nombre:", productos[i].nombre);
    var precio = prompt("Nuevo precio:", productos[i].precio);

    if (nombre != null && precio != null) {
        productos[i].nombre = nombre;
        productos[i].precio = Number(precio);
        guardar();
    }
}

// DELETE: eliminar un producto
function eliminar(i) {
    productos.splice(i, 1);
    guardar();
}

guardar();
