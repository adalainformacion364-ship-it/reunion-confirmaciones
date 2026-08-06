//==============================
// CONFIGURACIÓN
//==============================

const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbwhNzsT4cEhXzJOeI4bjDCPXts6Bd31RJLojkw0C-yK5yvgNTj-30-MCV9YIvkNxKJu/exec";

//==============================
// ELEMENTOS
//==============================

const modal = document.getElementById("modal");
const abrir = document.getElementById("btnConfirmar");
const cerrar = document.getElementById("cerrarModal");
const formulario = document.getElementById("formulario");

//==============================
// ABRIR MODAL
//==============================

abrir.addEventListener("click", () => {
    modal.style.display = "flex";
});

//==============================
// CERRAR MODAL
//==============================

cerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

//==============================
// ENVIAR FORMULARIO
//==============================

formulario.addEventListener("submit", async function (e) {

    e.preventDefault();

    const boton = document.querySelector(".btnEnviar");

    boton.disabled = true;
    boton.textContent = "Enviando...";

    const datos = {
        nombre: document.getElementById("nombre").value,
        apellidos: document.getElementById("apellidos").value,
        asistencia: document.getElementById("asistencia").value
    };

    try {

        const respuesta = await fetch(URL_SCRIPT, {
            method: "POST",
            redirect: "follow",
            body: JSON.stringify(datos)
        });

        if (!respuesta.ok) {
            throw new Error("Error al enviar la información.");
        }

        formulario.reset();
        modal.style.display = "none";

        Swal.fire({
            icon: "success",
            title: "¡Gracias!",
            text: "Tu asistencia fue registrada correctamente.",
            confirmButtonColor: "#4A6DFF",
            confirmButtonText: "Aceptar"
        });

    } catch (error) {

        console.error(error);

        Swal.fire({
            icon: "error",
            title: "Ocurrió un error",
            text: "No fue posible registrar tu asistencia. Inténtalo nuevamente.",
            confirmButtonColor: "#4A6DFF",
            confirmButtonText: "Aceptar"
        });

    } finally {

        boton.disabled = false;
        boton.textContent = "Confirmar";

    }

});