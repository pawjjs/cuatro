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

import { Lobby } from "./routes/lobby.js";

// const db = openDatabase()

// const allBooks = db.prepare(
//   'SELECT * FROM books'
// ).all();
// console.table(allBooks)

// db.close()

// Routery
import lobbyRouter from "./routes/lobby.js"
import Player from "./logic/player.js";


// Serwer; express, http, WebSocket
const app = express();
app.use(express.json());
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const frontendPath = path.join(import.meta.dirname);
app.use(express.static(frontendPath));

const port = 3000;

const swaggerSpec = swaggerJsdoc({
  swaggerDefinition: {
    openapi: "3.1.0",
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
export let players = new Map();
// Mapa aktywnych lobby
export let lobbies = new Map();

// Domyślne lobby i gracz do testów
let default_test_player = new Player(1, "DOMYŚLNY GRACZ TESTOWY")
players.set(default_test_player.id, default_test_player)
let default_test_lobby = new Lobby("DOMYŚLNE_LOBBY_TESTOWE", default_test_player, 1);
default_test_lobby.lobby_id = "1"
lobbies.set(default_test_lobby.lobby_id, default_test_lobby)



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
