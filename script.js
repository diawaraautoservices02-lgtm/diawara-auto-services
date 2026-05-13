const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
const quoteForm = document.querySelector("#quoteForm");
const note = document.querySelector(".form-note");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (quoteForm && note) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(quoteForm);
    const subject = encodeURIComponent("Demande de cotation - Diawara Auto Services");
    const body = encodeURIComponent(
      [
        `Nom: ${data.get("name")}`,
        `Telephone / WhatsApp: ${data.get("phone")}`,
        `Vehicule recherche: ${data.get("vehicle")}`,
        `Destination: ${data.get("destination")}`,
        `Message: ${data.get("message") || ""}`,
      ].join("\n")
    );

    note.textContent = "Votre application email va s'ouvrir avec la demande preparee.";
    window.location.href = `mailto:diawaraautoservices02@gmail.com?subject=${subject}&body=${body}`;
  });
}
