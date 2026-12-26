const promptBox = document.getElementById("prompt");
const status = document.getElementById("status");
document.getElementById("generate").addEventListener("click", () => {
  const prompt = promptBox.value.trim();
  if (!prompt) {
    status.textContent = "Escribe una descripción para preparar tu imagen.";
    promptBox.focus();
    return;
  }
  status.textContent = "La interfaz está lista. Falta conectar un motor de generación de imágenes.";
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
