document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario");
    const detalles = document.getElementById("detalles");
    const characterCount = document.getElementById("cuenta-caracteres");

    //contar los caracteres del mensaje que está bien para que sepan cuántos llevan x si acaso
    if (detalles && characterCount) {
        detalles.addEventListener("input", () => {
            characterCount.textContent = detalles.value.length;
        });
    }

    if (formulario) {
        formulario.addEventListener("submit", (event) => {
            document.querySelectorAll(".mensaje-error").forEach(el => el.remove());
            formulario.classList.remove("error-intentado");
            //esto es lo de evitar que se envíe si no es válido !!! importante para el futuro
            if (!formulario.checkValidity()) {
                event.preventDefault();
                formulario.classList.add("error-intentado");

                const primerError = formulario.querySelector(":invalid");
                
                if (primerError) {
                    primerError.focus();

                    let mensajeTexto = "Por favor, completa este campo obligatorio.";
                    if (primerError.validity.typeMismatch && primerError.type === "email") {
                        mensajeTexto = "Por favor, introduce una dirección de correo electrónico válida.";
                    }

                    const contenedorCampo = primerError.closest(".campo") || primerError.closest("fieldset");
                    if (contenedorCampo) {
                        const spanError = document.createElement("span");
                        spanError.className = "mensaje-error";
                        spanError.setAttribute("role", "alert");
                        spanError.textContent = mensajeTexto;
                        contenedorCampo.appendChild(spanError);
                    }
                }
            }
        });

        formulario.addEventListener("reset", () => {
            formulario.classList.remove("error-intentado");
            document.querySelectorAll(".mensaje-error").forEach(el => el.remove());
            if (characterCount) {
                characterCount.textContent = "0";
            }
        });
    }
});