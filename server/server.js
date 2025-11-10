import express from "express";
import http from "http";
import { Server } from "socket.io";
import { generateMetrics } from "./metrics.js";
import { generateLog } from "./logs.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let connectedUsers = 0;

// Conexão de clientes
io.on("connection", (socket) => {
  connectedUsers++;
  io.emit("userCount", connectedUsers);
  console.log(`🔌 Cliente conectado: ${socket.id}`);

  socket.on("disconnect", () => {
    connectedUsers--;
    io.emit("userCount", connectedUsers);
    console.log(`❌ Cliente desconectado: ${socket.id}`);
  });
});

// Envio de métricas e logs a cada 2 segundos
setInterval(() => {
  const metrics = generateMetrics();
  io.emit("metricsUpdate", metrics);

  const log = generateLog();
  io.emit("newLog", log);
}, 2000);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
