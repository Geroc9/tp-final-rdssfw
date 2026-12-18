const textoEstado = document.querySelector("#texto-estado");
const botonesComando = document.querySelectorAll("button[data-comando]");

function setBotonesDeshabilitados(estado) {
  botonesComando.forEach((boton) => {
    boton.disabled = estado;
  });
}

async function enviarComando(nombreComando) {
  setBotonesDeshabilitados(true);
  textoEstado.textContent = `Enviando "${nombreComando}"...`;

  try {
    const respuesta = await fetch("/api/comando", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comando: nombreComando }),
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || `Error HTTP ${respuesta.status}`);
    }

    textoEstado.textContent = datos.mensaje || `Comando "${nombreComando}" recibido.`;
  } catch (error) {
    textoEstado.textContent = `Error al enviar "${nombreComando}": ${error.message}`;
  } finally {
    setBotonesDeshabilitados(false);
  }
}

botonesComando.forEach((boton) => {
  boton.addEventListener("click", () => {
    const comando = boton.dataset.comando;
    enviarComando(comando);
  });
});
