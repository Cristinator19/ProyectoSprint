
/* ---------------- MENÚ HAMBURGUESA ---------------- */

export default function menu() {

  const btnHamburguesa = document.querySelector("#hamburger"); // Selecciona el botón
  const menuNavegacion = document.querySelector(".nav-links"); // Selecciona el menú
  const enlacesMenu = document.querySelectorAll(".nav-links a"); // Selecciona todos los enlaces

  /* ABRIR Y CERRAR EL MENÚ */

  btnHamburguesa.addEventListener("click", () => {

    btnHamburguesa.classList.toggle("active"); // Añade o quita active al botón
    menuNavegacion.classList.toggle("active"); // Añade o quita active al menú

    const menuAbierto = menuNavegacion.classList.contains("active"); // Comprueba si está abierto
    btnHamburguesa.setAttribute("aria-expanded", menuAbierto); // Actualiza el estado accesible

  });

  /* CERRAR EL MENÚ AL PULSAR UN ENLACE */

  enlacesMenu.forEach((enlace) => {

    enlace.addEventListener("click", () => {

      btnHamburguesa.classList.remove("active"); // Quita active del botón
      menuNavegacion.classList.remove("active"); // Oculta el menú
      btnHamburguesa.setAttribute("aria-expanded", "false");

    });

  });

  /* CERRAR EL MENÚ AL HACER CLIC FUERA */

  document.addEventListener("click", (event) => {

    // Comprobamos si el clic ha sido fuera del menú y del botón
    if (
      !menuNavegacion.contains(event.target) &&
      !btnHamburguesa.contains(event.target)
    ) {

      btnHamburguesa.classList.remove("active"); // Quita active del botón
      menuNavegacion.classList.remove("active"); // Oculta el menú
      btnHamburguesa.setAttribute("aria-expanded", "false");

    }
    });
  
}
