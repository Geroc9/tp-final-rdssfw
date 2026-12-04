const SERVER_URL = "http://192.168.1.10:3000"; // Cambiar por la IP real del servidor en la red

const estado = document.getElementById("estado");
const historial = document.getElementById("historial");
const botones = document.querySelectorAll("[data-comando]");

const mensajes = {
  adelante: "Avanzando",
  atras: "Retrocediendo",
  izquierda: "Girando a la izquierda",
  derecha: "Girando a la derecha",
  stop: "Robot detenido",
};

async function enviarComando(comando) {
  if (!mensajes[comando]) return;

  estado.textContent = `Enviando: ${mensajes[comando]}...`;

  try {
    const respuesta = await fetch(`${SERVER_URL}/api/comando`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ accion: comando }),
    });

    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    estado.textContent = `${mensajes[comando]} (${respuesta.status})`;
    agregarAlHistorial(comando, "Enviado");
  } catch (error) {
    estado.textContent = `Error al enviar (${error.message})`;
    agregarAlHistorial(comando, "Sin conexión");
  }
}

function agregarAlHistorial(comando, detalle) {
  const item = document.createElement("li");
  const hora = new Date().toLocaleTimeString("es-AR");
  item.textContent = `${hora} · ${mensajes[comando]} · ${detalle}`;
  historial.prepend(item);

  while (historial.children.length > 5) {
    historial.lastElementChild.remove();
  }
}

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    enviarComando(boton.dataset.comando);
  });
});