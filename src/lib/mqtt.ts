import mqtt from "mqtt";

const URL = "wss://<broker-url>/mqtt";
const USER = "<username>";
const PASS = "<password>";

let lastData: any = {
  raw: 0,
  concentration: 0,
  category: "Desconhecido",
  timestamp: null,
};

const client = mqtt.connect(URL, {
  username: USER,
  password: PASS,
});

client.on("connect", () => {
  client.subscribe("cidadeX/qualidade_ar/sensor1");
});

client.on("message", (_, msg) => {
  try {
    const data = JSON.parse(msg.toString());
    lastData = data;
  } catch {}
});

export function getLastData() {
  return lastData;
}
