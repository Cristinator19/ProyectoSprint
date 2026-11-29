
/* ---------------- MOSTRAR HABILIDADES ---------------- */

import { skills } from "../data/skills.js";
import loadIcons from "./loadIcons.js";

export default function skillsList() {

  // Seleccionamos el contenedor donde aparecerán las tarjetas
  const contenedorSkills = document.querySelector("#skills-list");

  // Si estamos en otra página que no tiene habilidades, salimos
  if (!contenedorSkills) {
    return;
  }

  // Filtramos las habilidades dominadas
  const skillsDominadas = skills.filter((skill) =>
    skill.state === "dominada"
  );

  // Generamos el HTML de cada tarjeta
  const tarjetas = skillsDominadas.map((skill) => {

    return `
      <article class="info-card">

        <img
          class="card-icon"
          src="${skill.icon}"
          alt=""
          data-fallback="${skill.fallbackIcon || ''}"
          >

        <h3>${skill.name}</h3>

        <p class="skill-level">${skill.level}</p>

        <p>${skill.description}</p>

        <div class="skill-tags">
          ${skill.tags.map((tag) =>
            `<span class="skill-tag">${tag}</span>`
          ).join("")}
        </div>

      </article>
    `;

  });

  // Insertamos todas las tarjetas en el HTML
  contenedorSkills.innerHTML = tarjetas.join("");

  loadIcons(contenedorSkills);

}
