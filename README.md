# No.22 · Online Clothing Store / Tienda de ropa online

🌐 [English](#english) · [Español](#español) · [Live demo](https://maikyeasy.github.io/No22/)

---

<a id="english"></a>
## 🇬🇧 English

### Description

**No.22** is a website for an urban clothing brand, built with **HTML, CSS and JavaScript only** (no frameworks) as a class project (1st year DAM, IES El Rincón). This is **delivery 2**: the static page from delivery 1 now has a responsive layout, a hamburger menu and a product **CRUD**.

### Features

- **Responsive header** with flexbox and media queries (mobile, tablet, desktop). On mobile the menu opens with the hamburger button.
- **Product CRUD** with an array of JSON objects saved in `localStorage`:
  - **Read**: the product list is drawn from the JSON data.
  - **Create**: the form adds a new product to the array.
  - **Update**: "Editar" asks for the new name and price.
  - **Delete**: "Eliminar" removes the product from the array.
- **Sections**: hero and collection (the CRUD).
- **Responsive footer**: stacked on mobile, in a row on tablet and desktop.

### Project structure

```
/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js        (hamburger menu and CRUD with JSON)
└── img/
    ├── logo.png
    ├── hero-urban-fashion.jpg
    ├── pink-camo-polo.jpg
    ├── white-polo.jpg
    ├── red-raglan-tshirt.jpg
    ├── suede-boot.jpg
    └── plaid-bag.jpg
```

### Responsive design

| Screen | Width | Menu | Products per row | Footer |
|--------|-------|------|------------------|----------------|
| Mobile | < 600 px | Hamburger | 2 | Stacked |
| Tablet | ≥ 600 px | Visible | 3 | Row |
| Desktop | ≥ 1024 px | Visible | 4 | Row |

### Naming conventions

- Everything is in Spanish: what the user sees and also the code names (ids, classes, functions and variables).
- `id` and `class`: kebab-case (`lista-productos`, `boton-menu`).
- JavaScript: variables and functions in camelCase (`mostrarProductos`).
- Indentation: 4 spaces.

### Technologies

- HTML5 with semantic tags, CSS3 (flexbox, media queries) and vanilla JavaScript.
- [Google Material Symbols](https://fonts.google.com/icons) for the icons (the only external library).

### How to run it

1. Clone the repository:
   ```bash
   git clone https://github.com/maikyeasy/No22.git
   ```
2. Open `index.html` in your browser. No installation or server needed.

### Acknowledgments

- IES El Rincón and my teachers, for the project brief and the feedback.
- [Cold Culture](https://coldcultureworldwide.com/es), the website that inspired the design.
- [Google Material Symbols](https://fonts.google.com/icons), for the icons.

### Author

**Jean Marcos Jaen Arias**, 1st year DAM (Cross-platform Application Development), 2026-2027 school year.

[⬆ Back to top](#no22--online-clothing-store--tienda-de-ropa-online)

---

<a id="español"></a>
## 🇪🇸 Español

### Descripción

**No.22** es la web de una marca de ropa urbana, hecha solo con **HTML, CSS y JavaScript** (sin frameworks) como proyecto de clase (1.º DAM, IES El Rincón). Esta es la **entrega 2**: la página estática de la entrega 1 ahora tiene diseño responsive, menú de hamburguesa y un **CRUD** de productos.

### Funcionalidades

- **Cabecera responsive** con flexbox y media queries (móvil, tablet, escritorio). En móvil el menú se abre con el botón de hamburguesa.
- **CRUD de productos** con un array de objetos JSON guardado en `localStorage`:
  - **Read (leer)**: el listado se dibuja a partir de los datos JSON.
  - **Create (crear)**: el formulario añade un producto nuevo al array.
  - **Update (modificar)**: «Editar» pide el nombre y el precio nuevos.
  - **Delete (eliminar)**: «Eliminar» borra el producto del array.
- **Secciones**: portada y colección (el CRUD).
- **Footer responsive**: apilado en móvil y en fila en tablet y escritorio.

### Estructura del proyecto

Es la misma que se muestra en la sección en inglés.

### Diseño responsive

| Pantalla | Ancho | Menú | Productos por fila | Footer |
|----------|-------|------|--------------------|---------------------|
| Móvil | < 600 px | Hamburguesa | 2 | Apilado |
| Tablet | ≥ 600 px | Visible | 3 | En fila |
| Escritorio | ≥ 1024 px | Visible | 4 | En fila |

### Convenciones de nombres

- Todo está en español: lo que ve el usuario y también los nombres del código (id, class, funciones y variables).
- `id` y `class`: kebab-case (`lista-productos`, `boton-menu`).
- JavaScript: variables y funciones en camelCase (`mostrarProductos`).
- Indentación: 4 espacios.

### Tecnologías utilizadas

- HTML5 con etiquetas semánticas, CSS3 (flexbox, media queries) y JavaScript puro.
- [Google Material Symbols](https://fonts.google.com/icons) para los iconos (la única librería externa).

### Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/maikyeasy/No22.git
   ```
2. Abre `index.html` en el navegador. No necesita instalación ni servidor.

### Agradecimientos

- IES El Rincón y mis profesores, por el enunciado del proyecto y las correcciones.
- [Cold Culture](https://coldcultureworldwide.com/es), la web que inspiró el diseño.
- [Google Material Symbols](https://fonts.google.com/icons), por los iconos.

### Autor

**Jean Marcos Jaen Arias**, 1.º DAM (Desarrollo de Aplicaciones Multiplataforma), curso 2026-2027.

[⬆ Volver arriba](#no22--online-clothing-store--tienda-de-ropa-online)
