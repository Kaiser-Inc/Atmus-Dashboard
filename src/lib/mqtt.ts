import mqtt, { MqttClient } from "mqtt";

export interface SensorData {
  aqi: number; 
  pm25: number;
  pm10: number;
  co2: number;
  o3: number;
  temp: number;
  status?: string;
}

let mqttClient: MqttClient | null = null;
let lastData: SensorData = {
  aqi: 0,
  pm25: 0,
  pm10: 0,
  co2: 0,
  o3: 0,
  temp: 0,
  status: "Aguardando..."
};

const MQTT_URL = "mqtt://test.mosquitto.org:1883";
const MQTT_TOPIC = "atmus/kaiser/sensor1";

if (!mqttClient) {
  mqttClient = mqtt.connect(MQTT_URL);

  mqttClient.on("connect", () => {
    console.log(`Connected to MQTT broker: ${MQTT_URL}`);
    mqttClient?.subscribe(MQTT_TOPIC, (err) => {
      if (err) {
        console.error("Subscription error:", err);
      } else {
        console.log(`Subscribed to topic: ${MQTT_TOPIC}`);
      }
    });
  });

  mqttClient.on("message", (topic, message) => {
    if (topic === MQTT_TOPIC) {
      try {
        const parsedData = JSON.parse(message.toString());
        lastData = { ...parsedData };
      } catch (error) {
        console.error("Failed to parse MQTT message:", error);
      }
    }
  });
}

export function getLastData(): SensorData {
  return lastData;
}