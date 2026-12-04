import { projects } from "../data/projects.js";

export function renderProjects() {

    const contenedor = document.querySelector("#projects-list");

    if (!contenedor) {
        return;
    }

    contenedor.innerHTML = projects.map(proyecto => `

    <article class="info-card project-card">

        <h3>${proyecto.title}</h3>

        <p>${proyecto.description}</p>

        <div class="skill-tags">
            ${proyecto.tags.map(tag => `
                <span class="skill-tag">${tag}</span>
            `).join("")}
        </div>

        <div class="project-links">

            ${proyecto.github ? `
                <a href="${proyecto.github}" class="btn"
                   target="_blank" rel="noopener noreferrer">
                    Ver en GitHub
                </a>
            ` : ""}

            ${proyecto.demo ? `
                <a href="${proyecto.demo}" class="btn btn-secondary"
                   target="_blank" rel="noopener noreferrer">
                    Demo en vivo
                </a>
            ` : ""}

        </div>

    </article>

    `).join("");

}