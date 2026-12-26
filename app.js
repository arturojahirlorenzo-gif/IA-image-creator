const promptBox = document.getElementById("prompt");
const status = document.getElementById("status");
const generate = document.getElementById("generate");

generate.addEventListener("click", async () => {
  const prompt = promptBox.value.trim();

  if (!prompt) {
    status.textContent = "Escribe una descripción.";
    promptBox.focus();
    return;
  }

  status.textContent = "Preparando conexión con IMAGES AI...";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
      throw new Error("Error de conexión");
    }

    const data = await response.json();

    if (data.image) {
      const img = document.createElement("img");
      img.src = data.image;
      img.style.maxWidth = "100%";
      img.alt = "Imagen generada";

      status.textContent = "¡Imagen creada!";
      document.getElementById("result").replaceChildren(img);
    } else {
      status.textContent = "No se recibió ninguna imagen.";
    }

  } catch (error) {
    status.textContent = "Falta configurar el servidor de generación.";
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
