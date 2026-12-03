
export function iniciarFormularioContacto() {

    const formulario = document.querySelector("#contact-form");
    const botonEnviar = document.querySelector("#contact-submit");
    const mensajeEstado = document.querySelector("#contact-status");

    if (!formulario || !botonEnviar || !mensajeEstado) {
        return;
    }

    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();

        // Desactivar el botón durante el envío
        botonEnviar.disabled = true;
        botonEnviar.textContent = "Enviando mensaje...";

        // Mostrar el estado del envío
        mensajeEstado.textContent = "Enviando, por favor espera...";
        mensajeEstado.className = "contact-status";

        //console.log("Formulario enviado");
        // Recoger los datos del formulario
        const datosFormulario = new FormData(formulario);

        // Obtener la URL para el envío mediante AJAX
        const url = formulario.getAttribute("action").replace(
            "formsubmit.co/",
            "formsubmit.co/ajax/"
        );

        // Controlar el tiempo máximo de espera
        const controlador = new AbortController();

        const temporizador = setTimeout(() => {
            controlador.abort();
        }, 60000);


        try {

            const respuesta = await fetch(url, {
                method: "POST",
                headers: {
                    "Accept": "application/json"
                },
                body: datosFormulario,
                signal: controlador.signal
            });

            if (!respuesta.ok) {
                throw new Error("Error al enviar el formulario");
            }

            const datos = await respuesta.json();

            // Comprobar que FormSubmit confirma el envío
            if (datos.success !== true && datos.success !== "true") {
                throw new Error("FormSubmit no ha confirmado el envío");
            }

            // Mostrar mensaje de éxito
            mensajeEstado.textContent = "¡Mensaje enviado correctamente! Gracias por contactar conmigo.";
            mensajeEstado.classList.add("success");

            // Limpiar los campos del formulario
            formulario.reset();

        } catch (error) {

            console.error(error);
            if (error.name === "AbortError") {
                mensajeEstado.textContent = "Se ha agotado el tiempo de espera. No se ha podido confirmar el envío.";
            } else {
                mensajeEstado.textContent = "No se ha podido confirmar el envío. Inténtalo más tarde.";
            }    
             mensajeEstado.classList.add("error");

        } finally {
            // Cancelar el temporizador
            clearTimeout(temporizador);
            botonEnviar.disabled = false;
            botonEnviar.textContent = "Enviar mensaje";
        }
    });

}