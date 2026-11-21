
/* IMPORTAR TEMPLATES */
import { header, footer } from "./templates/template.js";


/* IMPORTAR FUNCIONALIDADES */
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";

/* SELECCIONAR CONTENEDORES */
const headerContainer = document.querySelector("#header-container");
const footerContainer = document.querySelector("#footer-container");

/* INSERTAR HEADER Y FOOTER */
if (headerContainer) {
headerContainer.innerHTML = header;
}
if (footerContainer) {
footerContainer.innerHTML = footer;
}

/* INICIALIZAR MODO OSCURO */
darkMode();
menu();
