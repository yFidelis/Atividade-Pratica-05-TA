const logTypes = ["info", "warning", "error"];

export function generateLog() {
  const type = logTypes[Math.floor(Math.random() * logTypes.length)];
  const messages = {
    info: "Requisição processada com sucesso.",
    warning: "Tempo de resposta alto detectado.",
    error: "Falha na conexão com o banco de dados."
  };
  return {
    type,
    message: messages[type],
    time: new Date().toLocaleTimeString()
  };
}
