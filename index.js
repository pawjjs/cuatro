import { WebSocketServer } from "ws";
import http from "http";
import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import YAML from "yaml";
import { readFile } from 'node:fs/promises';
import { readFileSync } from "node:fs";
import path from "node:path";
import { openDatabase } from './db.js'

// const db = openDatabase()

// const allBooks = db.prepare(
//   'SELECT * FROM books'
// ).all();
// console.table(allBooks)

// db.close()

// Routery
import lobbyRouter from "./routes/lobby.js"


// Serwer; express, http, WebSocket
const app = express();
app.use(express.json());
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const frontendPath = path.join(import.meta.dirname, "dist");
app.use(express.static(frontendPath));

const port = 3000;

const swaggerSpec = swaggerJsdoc({
  swaggerDefinition: {
    openapi: "3.2.1",
    info: {
      title: "Lobby API",
      version: "1.0.0",
      description: "API do zarządzania Lobby"
    },
    servers: [
      { url: `http://localhost:${port}` }
    ]
  },
  apis: [
    "./routes/lobby.js"
  ]
})

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);


// Mapa zalogowanych graczy (w tym guestów bez założonego konta)
let players = new Map();
// Mapa aktywnych lobby
let lobbies = new Map();




// Routing

app.get("/api/ping", (req, res) => {
  res.json({ message: "Backend dziala z Vue" });
});

app.get("/api", (req, res) => {
  res.status(404).json({ error: "Endpoint nie istnieje" });
});

// Routing na Lobby
app.use("/lobby", lobbyRouter);

// GET: Logowanie
app.get("/login", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
})
// GET: Rejestracja
app.get("/register", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
})

app.use(express.static(frontendPath))

app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"))
})

// WSS on...
wss.on("connection", (client) => {
  console.log("Połączenie")
  // Wiadomość do klienta przy połączeniu
  client.send("Połączono z serwerem");

  // Wiadomość od klienta
  client.on("message", (msg) => {
    console.log(msg)
  })
})


server.listen(port, () => {
  console.log("Server działa!")
})
