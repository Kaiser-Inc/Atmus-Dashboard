import mqtt from "mqtt";

export interface SensorData {
  pm25: number;
  pm10: number;
  co2: number;
  o3: number;
  temp: number;
  status: string;
}

const BROKER_URL = "mqtt://test.mosquitto.org:1883";
const TOPIC = "atmus/kaiser/sensor1";

let lastData: SensorData = {
  pm25: 0,
  pm10: 0,
  co2: 0,
  o3: 0,
  temp: 0,
  status: "Aguardando...",
};

let client: mqtt.MqttClient;

if (!global.mqttClient) {
  console.log(`[MQTT] Conectando ao broker ${BROKER_URL}...`);
  client = mqtt.connect(BROKER_URL);

  client.on("connect", () => {
    console.log(`[MQTT] Conectado! Inscrevendo-se em: ${TOPIC}`);
    client.subscribe(TOPIC);
  });

  client.on("message", (topic, message) => {
    if (topic === TOPIC) {
      try {
        const payload = message.toString();
        const data = JSON.parse(payload) as SensorData;
        if (typeof data.temp === "number" && data.status) {
          lastData = data;
        }
      } catch (error) {
        console.error("[MQTT] Erro ao processar JSON:", error);
      }
    }
  });

  client.on("error", (err) => {
    console.error("[MQTT] Erro de conexão:", err);
  });

  global.mqttClient = client;
} else {
  client = global.mqttClient;
}

export function getLastData(): SensorData {
  return lastData;
}

declare global {
  var mqttClient: mqtt.MqttClient | undefined;
}
