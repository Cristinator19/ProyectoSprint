
/* ---------------- MODO OSCURO ---------------- */

export default function darkMode() {

  const btnModoOscuro = document.querySelector("#btnModoOscuro"); // Selecciona el botón
  const iconoTema = document.querySelector("#iconoTema"); // Selecciona la imagen del botón

  btnModoOscuro.addEventListener("click", () => { // Detecta el clic

    document.body.classList.toggle("dark-mode"); // Añade o quita la clase dark-mode

    const modoOscuroActivo = document.body.classList.contains("dark-mode"); // Comprueba si está activo

    if (modoOscuroActivo) {
    iconoTema.src = "./img/moon.svg"; // Muestra la luna en modo oscuro
    iconoTema.alt = "Modo oscuro";
    btnModoOscuro.setAttribute("aria-label", "Activar modo claro");

    } else {
    iconoTema.src = "./img/sun.svg"; // Muestra el sol en modo claro
    iconoTema.alt = "Modo claro";
    btnModoOscuro.setAttribute("aria-label", "Activar modo oscuro");
    }

  });

}