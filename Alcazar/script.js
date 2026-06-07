const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const nombre = data.get("nombre").trim();
  const telefono = data.get("telefono").trim();
  const servicio = data.get("servicio");
  const mensaje = data.get("mensaje").trim();

  if (!nombre || !telefono || !servicio || !mensaje) {
    formNote.textContent = "Por favor complete todos los campos antes de enviar.";
    return;
  }

  const whatsappText = [
    "Hola, quiero solicitar una consulta con Alcázar & Asociados.",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
    `Servicio: ${servicio}`,
    `Mensaje: ${mensaje}`
  ].join("\n");

  formNote.textContent = "Abriendo WhatsApp con su solicitud preparada...";
  window.open(`https://wa.me/520000000000?text=${encodeURIComponent(whatsappText)}`, "_blank", "noopener,noreferrer");
  contactForm.reset();
});
