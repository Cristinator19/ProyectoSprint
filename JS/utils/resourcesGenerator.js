/* ---------------- GENERADOR DE RECURSOS ---------------- */

import { resources } from "../data/resources.js";

export default function resourcesGenerator() {

  /* ---------------- SELECCIONAR CONTENEDORES ---------------- */

  const contenedorTabs = document.querySelector("#resources-tabs");
  const contenedorRecursos = document.querySelector("#resources-content");

  // Si estamos en otra página, salimos
  if (!contenedorTabs || !contenedorRecursos) {
    return;
  }


  /* ---------------- GENERAR PESTAÑAS ---------------- */

  const pestanas = resources.map((resource, index) => {

    return `
      <button
        type="button"
        class="resource-tab ${index === 0 ? "active" : ""}"
        data-tab="${index}"
      >
        ${resource.category}
      </button>
    `;

  });

  contenedorTabs.innerHTML = pestanas.join("");


  /* ---------------- GENERAR PANELES ---------------- */

  const paneles = resources.map((resource, index) => {

    // Generamos las tarjetas de cada categoría
    const tarjetas = resource.items.map((item) => {

      return `
        <a
          href="${item.url}"
          class="info-card resource-card"
          target="_blank"
          rel="noopener noreferrer"
        >

          <h3>${item.title}</h3>

          <p>${item.note}</p>

        </a>
      `;

    });

    // Generamos el panel que contiene las tarjetas
    return `
      <section
        class="resource-panel ${index === 0 ? "active" : ""}"
        data-panel="${index}"
      >

        ${tarjetas.join("")}

      </section>
    `;

  });

  contenedorRecursos.innerHTML = paneles.join("");


  /* ---------------- EVENTOS DE LAS PESTAÑAS ---------------- */

  const botones = contenedorTabs.querySelectorAll(".resource-tab");
  const panelesRecursos = contenedorRecursos.querySelectorAll(".resource-panel");

  botones.forEach((boton) => {

    boton.addEventListener("click", () => {

      // Obtenemos el índice de la pestaña pulsada
      const indice = boton.dataset.tab;

      // Desactivamos todas las pestañas
      botones.forEach((tab) => {
        tab.classList.remove("active");
      });

      // Ocultamos todos los paneles
      panelesRecursos.forEach((panel) => {
        panel.classList.remove("active");
      });

      // Activamos la pestaña seleccionada
      boton.classList.add("active");

      // Buscamos el panel correspondiente
      const panelActivo = contenedorRecursos.querySelector(
        `[data-panel="${indice}"]`
      );

      // Mostramos el panel seleccionado
      panelActivo.classList.add("active");

    });

  });

}