/* ==========================================================================
   OMEGA — formulario de contacto (validación simple, envío simulado)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    success.classList.add("show");
    showToast("Mensaje enviado correctamente");
    form.reset();
    setTimeout(() => success.classList.remove("show"), 5000);
  });
});
