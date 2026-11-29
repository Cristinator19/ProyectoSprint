/* ---------------- MOSTRAR CHEATSHEETS ---------------- */

import { cheatsheets } from "../data/cheatsheets.js";
import loadIcons from "./loadIcons.js";

export default function cheatsheetsList() {

  // Seleccionamos el contenedor de las tarjetas
  const contenedorCheatsheets = document.querySelector("#cheatsheets-list");

  // Si estamos en otra página, salimos
  if (!contenedorCheatsheets) {
    return;
  }

  // Generamos el HTML de cada tarjeta
  const tarjetas = cheatsheets.map((cheatsheet) => {

    return `
      <a href="${cheatsheet.link}" class="info-card cheatsheet-card">

        <img
          class="card-icon"
          src="${cheatsheet.icon}"
          alt=""
          data-fallback="${cheatsheet.fallbackIcon || ''}"
        >

        <h3>${cheatsheet.name}</h3>

        <p>Guía rápida de referencia</p>

      </a>
    `;

  });

  // Insertamos las tarjetas en el HTML
  contenedorCheatsheets.innerHTML = tarjetas.join("");

  loadIcons(contenedorCheatsheets);
}