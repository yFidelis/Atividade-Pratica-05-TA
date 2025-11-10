export function generateMetrics() {
  return {
    cpu: (Math.random() * 100).toFixed(1),
    ram: (Math.random() * 100).toFixed(1),
    requests: Math.floor(Math.random() * 500),
    responseTime: (Math.random() * 300).toFixed(0),
    timestamp: new Date().toLocaleTimeString()
  };
}
