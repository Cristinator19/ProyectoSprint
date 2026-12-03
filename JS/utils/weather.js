/* ---------------- WIDGET DEL TIEMPO ---------------- */


/* ---------------- COMPROBAR PERMISO DE UBICACIÓN ---------------- */

async function comprobarPermisoUbicacion() {

    try {

        const permiso = await navigator.permissions.query({
            name: "geolocation"
        });

        return permiso.state;

    } catch (error) {

        return "prompt";

    }
}

/* ---------------- CONSULTAR WEATHERAPI ---------------- */

async function obtenerTiempo(ubicacion) {

    const apiKey = "7d1c7330aa094a369b0180440260212";
  
    //const ciudad = "Sevilla";

    //const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${ciudad}&lang=es`;

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${ubicacion}&lang=es`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error("Error al obtener los datos del clima");
    }

    const datos = await respuesta.json();

    return datos;
}

/* ---------------- MOSTRAR DATOS EN EL WIDGET ---------------- */

function mostrarTiempo(datos) {

    const iconoTiempo = document.querySelector("#weather-icon");
    const temperatura = document.querySelector("#weather-temp");
    const nombreCiudad = document.querySelector("#weather-city");

    temperatura.textContent = `${datos.current.temp_c} °C`;
    nombreCiudad.textContent = datos.location.name;
    iconoTiempo.src = `https:${datos.current.condition.icon}`;
    iconoTiempo.alt = datos.current.condition.text;

    nombreCiudad.title = datos.location.name;

    // Mostrar el widget cuando los datos estén disponibles
    document.querySelector("#weather-widget").classList.add("visible");
    nombreCiudad.textContent = "La línea de la Concepción";
}

function obtenerUbicacionGPS() {
 return new Promise((resolve, reject) => {

    //Comprobar si el navegador soporta la geolocalización
    if (!navigator.geolocation) {
        reject(new Error("La geolocalización no es compatible con este navegador."));
        return;
    }
    //Configuración de la geolocalización
    const opciones = {
            enableHighAccuracy: false, // No necesitamos una precisión alta
            timeout: 10000, // Tiempo máximo de espera para obtener la ubicación  
            maximumAge: 300000  //Permite reutilizar una ubicación de hasta 5 minutos
    };

    //Obtener la ubicación del usuario
    navigator.geolocation.getCurrentPosition(
        (position) => { 
            resolve(position);
        },
        (error) => {
            reject(error);
        },
        opciones
    );
  });
}


/* ---------------- FUNCIÓN PRINCIPAL ---------------- */

export default async function getWeather() {

    const permiso = await comprobarPermisoUbicacion();

    // Mostrar Sevilla si todavía no tenemos permiso
    if (permiso !== "granted") {

        try {

            const datosIniciales = await obtenerTiempo("Sevilla");

            mostrarTiempo(datosIniciales);

        } catch (error) {

            console.error("Error al obtener el tiempo inicial:", error);

            document.querySelector("#weather-city").textContent = "No disponible";

        }
    }

    // Si el permiso está denegado, terminamos
    if (permiso === "denied") {
        return;
    }

    // Obtener el tiempo de la ubicación del usuario
    try {

        const posicion = await obtenerUbicacionGPS();

        const { latitude, longitude } = posicion.coords;

        const datos = await obtenerTiempo(`${latitude},${longitude}`);

        mostrarTiempo(datos);

    } catch (error) {

        console.warn("No se pudo actualizar la ubicación:", error);

        // Si tenía permiso, pero ha fallado la consulta
        if (permiso === "granted") {

            try {

                const datos = await obtenerTiempo("Sevilla");

                mostrarTiempo(datos);

            } catch (error) {

                console.error("Error al obtener el tiempo:", error);

                document.querySelector("#weather-city").textContent = "No disponible";

            }
        }
    }
}