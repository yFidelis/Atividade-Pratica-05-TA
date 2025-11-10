const socket = io();

// === Gráficos ===
const charts = {};
function createChart(ctx, label, color) {
  return new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [{
        label,
        data: [],
        borderColor: color,
        borderWidth: 2,
        tension: 0.3
      }]
    },
    options: {
      scales: {
        x: { display: false },
        y: { min: 0, max: 100 }
      }
    }
  });
}

charts.cpu = createChart(document.getElementById("chartCPU"), "CPU (%)", "#ff6384");
charts.ram = createChart(document.getElementById("chartRAM"), "RAM (%)", "#36a2eb");
charts.reqs = createChart(document.getElementById("chartReqs"), "Req/s", "#4bc0c0");
charts.resp = createChart(document.getElementById("chartResp"), "Tempo de Resposta (ms)", "#ffcd56");

// === Atualiza métricas ===
socket.on("metricsUpdate", (data) => {
  updateChart(charts.cpu, data.cpu, data.timestamp);
  updateChart(charts.ram, data.ram, data.timestamp);
  updateChart(charts.reqs, data.requests, data.timestamp);
  updateChart(charts.resp, data.responseTime, data.timestamp);

  checkAlert("CPU", data.cpu, 85);
  checkAlert("RAM", data.ram, 90);
});

function updateChart(chart, value, label) {
  const maxPoints = 20;
  chart.data.labels.push(label);
  chart.data.datasets[0].data.push(value);
  if (chart.data.labels.length > maxPoints) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.update();
}

// === Alertas ===
function checkAlert(metric, value, limit) {
  if (value > limit) {
    const logContainer = document.getElementById("logContainer");
    const alert = document.createElement("div");
    alert.classList.add("log", "warning");
    alert.textContent = `⚠️ Alerta: ${metric} em ${value}%`;
    logContainer.appendChild(alert);
    logContainer.scrollTop = logContainer.scrollHeight;
  }
}

// === Logs ===
socket.on("newLog", (log) => {
  const logContainer = document.getElementById("logContainer");
  const div = document.createElement("div");
  div.classList.add("log", log.type);
  div.textContent = `[${log.time}] ${log.message}`;
  logContainer.appendChild(div);
  logContainer.scrollTop = logContainer.scrollHeight;
});

// === Usuários ===
socket.on("userCount", (count) => {
  document.getElementById("userCount").textContent = `Usuários conectados: ${count}`;
});
