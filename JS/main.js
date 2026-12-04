
/* IMPORTAR TEMPLATES */
import { header, footer } from "./templates/template.js";
import resourcesGenerator from "./utils/resourcesGenerator.js";
import getWeather from "./utils/weather.js";
import { iniciarFormularioContacto } from "./utils/contacto.js";
import { renderProjects } from "./utils/projectsList.js";

/* IMPORTAR FUNCIONALIDADES */
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";
import skillsList from "./utils/skillsList.js";
import cheatsheetsList from "./utils/cheatsheetsList.js";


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
skillsList();
cheatsheetsList();
resourcesGenerator();
getWeather();
iniciarFormularioContacto();
renderProjects();