document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("navbar-placeholder");
    if (!contenedor) return;

    // Detecta si la página actual está dentro de la carpeta /paginas/
    const enSubcarpeta = window.location.pathname.includes("/paginas/");
    const prefijo = enSubcarpeta ? "../" : "";

    contenedor.innerHTML = `
    <header class="site-header">
        <nav class="navbar">
            <div class="logo">
                <a href="${prefijo}index.html"><img src="${prefijo}Imagenes/logo.png" alt="Logo" width="50"></a>
            </div>

            <input type="checkbox" id="menu-toggle">
            <label for="menu-toggle" class="menu-icon">☰</label>

            <ul class="nav-links">
                <li><a href="${prefijo}index.html">INICIO</a></li>
                <li><a href="${prefijo}paginas/quienesSomos.html">¿QUIENES SOMOS?</a></li>
                <li><a href="${prefijo}paginas/productos.html">PRODUCTOS</a></li>
                <li><a href="${prefijo}paginas/contactos.html">CONTACTOS</a></li>
            </ul>
        </nav>
    </header>
    `;

    // Marca el enlace activo automáticamente
    const archivoActual = window.location.pathname.split("/").pop() || "index.html";
    contenedor.querySelectorAll(".nav-links a").forEach(enlace => {
        if (enlace.getAttribute("href").endsWith(archivoActual)) {
            enlace.classList.add("active");
        }
    });
});
