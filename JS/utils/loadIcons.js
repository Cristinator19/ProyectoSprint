/* ---------------- CARGA DE ICONOS ---------------- */

export default function loadIcons(container) {

  const icons = container.querySelectorAll(".card-icon");

  icons.forEach((icon) => {

    let timer;

    // Cargar icono alternativo
    function fallback() {

      clearTimeout(timer);

      if (icon.dataset.fallback) {

        const alternative = icon.dataset.fallback;
        icon.dataset.fallback = "";

        icon.src = alternative;

        timer = setTimeout(fallback, 2000);

      } else {

        icon.style.visibility = "hidden";

      }
    }

    // Si carga correctamente, cancelar el temporizador
    icon.addEventListener("load", () => {
      clearTimeout(timer);
    });

    // Si falla, cargar la alternativa
    icon.addEventListener("error", fallback);

    // Comprobar si la imagen ya ha terminado de cargar
    if (icon.complete) {
      if (icon.naturalWidth === 0) {
        fallback();
      }
    } else {
      timer = setTimeout(fallback, 2000);
    }

  });

}