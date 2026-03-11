const io = require("socket.io")(3001, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);

  socket.on("message", (msg) => {
    // Enviamos el mensaje a todos, incluyendo al que lo envió
    io.emit("message", {
      ...msg,
      id: Date.now(),
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado");
  });
});

console.log("Servidor Socket.io corriendo en el puerto 3001");