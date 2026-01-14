document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.querySelector("form");

    if (formulario) {
        formulario.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("✅ Suscripción enviada correctamente. ¡Gracias por registrarte!");
            formulario.reset();
        });
    }

});
