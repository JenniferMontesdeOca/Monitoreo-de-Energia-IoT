import { env } from './src/config/env.js';

const API_URL = `http://localhost:${env.port}/api/metrics`;

function randomStatusCode() {
  const pool = [200, 200, 200, 400, 500];
  return pool[Math.floor(Math.random() * pool.length)];
}

function randomMetric(nodeId) {
  const statusCode = randomStatusCode();
  const watts = Number((Math.random() * 5000 + 500).toFixed(2));
  const voltage = Number((Math.random() * 60 + 180).toFixed(2));

  let message = 'Operación normal del sistema';
  if (statusCode === 400) message = 'Baja eficiencia detectada en panel';
  if (statusCode === 500) message = 'Falla crítica en inversor principal';

  return {
    nodeId,
    wattsGenerated: watts,
    voltage,
    statusCode,
    message,
    timestamp: new Date().toISOString(),
  };
}

async function getNodes() {
  const response = await fetch(`http://localhost:${env.port}/api/nodes`, {
    headers: {
      Authorization: `Bearer ${env.simulatorToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('No fue posible obtener nodos para el simulador');
  }

  return response.json();
}

async function sendMetric(metric) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.simulatorToken}`,
    },
    body: JSON.stringify(metric),
  });

  const data = await response.json();
  console.log('Métrica enviada:', data.id || data.message);
}

async function run() {
  const nodes = await getNodes();

  if (!nodes.length) {
    console.log('No hay nodos sembrados. Ejecuta el seed primero.');
    process.exit(0);
  }

  console.log(`Simulador activo. Enviando métricas cada 5 segundos a ${nodes.length} nodos.`);

  setInterval(async () => {
    try {
      const node = nodes[Math.floor(Math.random() * nodes.length)];
      const metric = randomMetric(node.id);
      await sendMetric(metric);
    } catch (error) {
      console.error('Error en simulador:', error.message);
    }
  }, 5000);
}

run().catch((error) => console.error(error));
