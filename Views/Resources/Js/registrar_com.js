document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formComida");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreComida").value.trim();
    const hora = document.getElementById("horaComida").value.trim();
    const cal = document.getElementById("calorias").value.trim();

    if (nombre === "" || hora === "" || cal === "") {
      alert("Todos los campos son obligatorios");
    } else {
      alert("Comida registrada con éxito!");
    }
  });
});