//====================================================
// TRAVELFLOW - SISTEMA DE VIÁTICOS
//====================================================

const WEBHOOK_URL =
"https://oscarluxz.app.n8n.cloud/webhook-test/solicitud-viaticos";

//====================================================
// ELEMENTOS
//====================================================

const form = document.getElementById("formViaticos");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const destino = document.getElementById("destino");
const fecha = document.getElementById("fecha_viaje");
const valor = document.getElementById("valor");

const boton = document.getElementById("btnEnviar");
const mensaje = document.getElementById("mensaje");

//====================================================
// FORMATO MONEDA
//====================================================

valor.addEventListener("input", () => {

    let numero = valor.value.replace(/\D/g, "");

    if (numero === "") {

        valor.value = "";
        return;

    }

    valor.value = Number(numero).toLocaleString("es-CO");

});

//====================================================
// MENSAJES
//====================================================

function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    mensaje.className = tipo;

    mensaje.style.opacity = "0";

    setTimeout(() => {

        mensaje.style.opacity = "1";

    }, 100);

}

//====================================================
// VALIDACIONES
//====================================================

function validarCorreo(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

//====================================================
// ENVIAR
//====================================================

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    mensaje.textContent = "";

    if (nombre.value.trim() === "") {

        mostrarMensaje("Ingrese su nombre.", "error");

        nombre.focus();

        return;

    }

    if (!validarCorreo(correo.value)) {

        mostrarMensaje("Correo electrónico inválido.", "error");

        correo.focus();

        return;

    }

    if (destino.value === "") {

        mostrarMensaje("Seleccione un destino.", "error");

        destino.focus();

        return;

    }

    if (fecha.value === "") {

        mostrarMensaje("Seleccione la fecha del viaje.", "error");

        fecha.focus();

        return;

    }

    if (valor.value === "") {

        mostrarMensaje("Ingrese el valor solicitado.", "error");

        valor.focus();

        return;

    }

    boton.disabled = true;

    boton.innerHTML = `

        <i class="fa-solid fa-spinner fa-spin"></i>

        Enviando...

    `;

    const datos = {

        nombre: nombre.value.trim(),

        correo: correo.value.trim(),

        destino: destino.value,

        fecha_viaje: fecha.value,

        valor_solicitado: Number(

            valor.value.replace(/\./g, "")

        )

    };

    try {

        const response = await fetch(WEBHOOK_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(datos)

        });

        if (!response.ok) {

            throw new Error();

        }

        mostrarMensaje(

            "Solicitud registrada correctamente.",

            "success"

        );

        form.reset();

    }

    catch {

        mostrarMensaje(

            "No fue posible registrar la solicitud.",

            "error"

        );

    }

    finally {

        boton.disabled = false;

        boton.innerHTML = `

            <i class="fa-solid fa-arrow-right"></i>

            Registrar Solicitud

        `;

    }

});

//====================================================
// EFECTO EN INPUTS
//====================================================

document.querySelectorAll("input, select").forEach(campo => {

    campo.addEventListener("focus", () => {

        campo.parentElement.classList.add("active");

    });

    campo.addEventListener("blur", () => {

        campo.parentElement.classList.remove("active");

    });

});