const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API nhận donate
app.post("/donate", (req, res) => {
  const { name, amount, message } = req.body;
  console.log("💰 New donate:", name, amount, message);

  // Phát sự kiện cho overlay
  io.emit("newDonate", { name, amount, message });

  res.json({ success: true });
});

// Khi có client kết nối (overlay)
io.on("connection", (socket) => {
  console.log("🔌 Overlay connected:", socket.id);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});
