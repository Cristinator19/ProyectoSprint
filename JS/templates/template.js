
/* ---------------- HEADER ---------------- */

export const header = `
    <a href="index.html" class="logo">CR</a>

    <nav aria-label="menu" id="menu" class="nav-links">
      <ul class="menu-list">
        <li><a href="about.html">About</a></li>
        <li><a href="index.html#skills">Habilidades</a></li>
        <li><a href="index.html#cheatsheets">Cheatsheets</a></li>
        <li><a href="recursos.html">Recursos</a></li>
        <li><a href="contacto.html">Contacto</a></li>
      </ul>
    </nav>

    <!-- Botón para cambiar entre modo claro y oscuro -->
    <button id="btnModoOscuro" type="button" aria-label="Activar modo oscuro">
    <img id="iconoTema" src="./img/sun.svg" alt="Modo claro" />
    </button>

    <!-- WIDGET DEL TIEMPO -->
    <div id="weather-widget" class="weather-widget">

        <div class="weather-info">

            <img id="weather-icon" alt="" />

            <span id="weather-temp">-- °C</span>

        </div>

        <span id="weather-city">Cargando...</span>

    </div>

    <!-- Botón hamburguesa -->
    <button class="hamburger" id="hamburger"
      type="button" aria-label="Menú de navegación" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </button>
`;


/* ---------------- FOOTER ---------------- */

export const footer = `
    <nav aria-label="Navegación del pie de página">
      <ul class="footer-list">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contacto.html">Contacto</a></li>
        <li><a href="https://github.com/Cristinator19?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://es.linkedin.com/in/cristina-roda-espinosa-19474612b" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      </ul>
    </nav>

    <p>Hecho con <span class="heart">❤️</span> por Cristina</p>
    <p>&copy; 2026 Cristina Roda - Portfolio personal</p>
`;
