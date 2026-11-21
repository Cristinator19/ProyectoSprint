
/* ---------------- MODO OSCURO ---------------- */

export default function darkMode() {

  const btnModoOscuro = document.querySelector("#btnModoOscuro"); // Selecciona el botón
  const iconoTema = document.querySelector("#iconoTema"); // Selecciona la imagen

  /* RECUPERAR EL TEMA GUARDADO */

  const temaGuardado = localStorage.getItem("theme"); // Obtiene el tema guardado en el navegador

  if (temaGuardado === "dark") {
    document.body.classList.add("dark-mode"); // Activa el modo oscuro si estaba guardado
    }

  /* ACTUALIZAR EL ICONO */

  function actualizarIcono() {

    const modoOscuroActivo = document.body.classList.contains("dark-mode"); // Comprueba el modo actual

    if (modoOscuroActivo) {
      iconoTema.src = "./img/moon.svg"; // Luna cuando está en modo oscuro
      iconoTema.alt = "Modo oscuro";
      btnModoOscuro.setAttribute("aria-label", "Activar modo claro");

    } else {
      iconoTema.src = "./img/sun.svg"; // Sol cuando está en modo claro
      iconoTema.alt = "Modo claro";
      btnModoOscuro.setAttribute("aria-label", "Activar modo oscuro");
    }
  }

  actualizarIcono(); // Muestra el icono correcto al cargar la página

  /* CAMBIAR EL TEMA AL PULSAR EL BOTÓN */

  btnModoOscuro.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode"); // Activa o desactiva el modo oscuro

    const modoOscuroActivo = document.body.classList.contains("dark-mode"); // Comprueba el nuevo estado

    if (modoOscuroActivo) {
      localStorage.setItem("theme", "dark"); // Guarda la preferencia oscura
    } else {
      localStorage.setItem("theme", "light"); // Guarda la preferencia clara
    }

    actualizarIcono(); // Actualiza la imagen después del cambio

  });

}
