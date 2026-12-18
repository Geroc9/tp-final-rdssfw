const express = require("express");
const path = require("path");
const mqtt = require("mqtt");

const app = express();
const PUERTO = process.env.PORT || 3000;

const BROKER_URL = process.env.MQTT_URL || "mqtt://localhost:1883";
const TOPIC_COMANDO = process.env.MQTT_TOPIC || "yolo/comando";

let mqttConectado = false;

const clienteMqtt = mqtt.connect(BROKER_URL, {
  reconnectPeriod: 10000,
  connectTimeout: 4000,
});

clienteMqtt.on("connect", () => {
  mqttConectado = true;
  console.log(`MQTT conectado a ${BROKER_URL} (topic: ${TOPIC_COMANDO})`);
});

clienteMqtt.on("close", () => {
  mqttConectado = false;
});

clienteMqtt.on("error", (error) => {
  mqttConectado = false;
  console.error("Aviso MQTT:", error.message);
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

app.post("/api/comando", (req, res) => {
  const { comando } = req.body || {};
  const comandosValidos = ["adelante", "atras", "izquierda", "derecha", "stop"];

  if (!comandosValidos.includes(comando)) {
    return res.status(400).json({
      ok: false,
      mensaje: "Comando no válido",
    });
  }

  console.log(`[HTTP] Comando recibido: ${comando}`);

  if (!mqttConectado) {
    return res.json({
      ok: true,
      comando,
      mqtt: false,
      topic: TOPIC_COMANDO,
      mensaje: `Comando "${comando}" recibido.`,
    });
  }

  clienteMqtt.publish(TOPIC_COMANDO, comando, { qos: 0 }, (error) => {
    if (error) {
      return res.status(500).json({
        ok: false,
        mensaje: "Error al publicar en MQTT",
        detalle: error.message,
      });
    }

    console.log(`[MQTT] Publicado en ${TOPIC_COMANDO}: ${comando}`);
    return res.json({
      ok: true,
      comando,
      mqtt: true,
      topic: TOPIC_COMANDO,
      mensaje: `Comando "${comando}" recibido.`,
    });
  });
});

app.get("/api/video", (req, res) => {
  res.writeHead(200, {
    "Content-Type": "multipart/x-mixed-replace; boundary=frame",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
});

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});
