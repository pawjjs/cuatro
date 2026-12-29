import { Router } from "express";
import { randomUUID } from "node:crypto";
import path from "node:path";
import Game from "../logic/game.js";
import Player from "../logic/player.js";
import { players, lobbies } from "../index.js";
import { type } from "node:os";

const router = Router();


// Klasa lobby
export class Lobby {
    constructor(lobby_name, players, hostID) {
        this.lobby_id = randomUUID();
        this.lobby_name = lobby_name;
        this.players = players;
        this.hostID = hostID;
        this.game;
    }

    // Rozpoczęcie gry w Lobby
    startLobbyGame() {
        this.game = new Game(this.players);
        this.game.startGame()
    }
}



// Endpointy
// GET: Strona z listą Lobby
/**
 * @openapi
 * /lobby:
 *  get:
 *      summary: Lista Lobby
 *      tags:
 *          - Lobby
 *      responses:
 *          '200':
 *              description: Lista Lobby
 *          '400':
 *              description: Nie znaleziono żadnego Lobby
 */
router.get("/", (req, res) => {
    console.log("GET: lobby - ", import.meta.dirname);

    // Zwraca info o wszystkich Lobby jako JSON
    res.json(
        [...lobbies.values()]
    );
})

// POST: Utworzenie nowego Lobby
/**
 * @openapi
 * /lobby/create:
 *  post:
 *      summary: Utworzenie nowego Lobby
 *      tags:
 *          - Lobby
 *      responses:
 *          '200':
 *              description: Utworzenie nowego Lobby
 *          '400':
 *              description: Nie udało się utworzyć nowego Lobby
 */
router.post("/create/", (req, res) => {
    console.log("POST: lobby - ", import.meta.dirname)

    // Gracz testowy
    const host_id = 2137;
    let player = new Player(host_id, "TESTOWY_GRACZ");
    players.set(host_id, player);

    // Lobby testowe
    let lobby = new Lobby("TESTOWE LOBBY", player, host_id);
    lobbies.set(lobby.lobby_id, lobby);


    res.send("UTWORZONO LOBBY O ID: " + lobby.lobby_id)
    
    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

// GET: zwraca dane Lobby o podanym ID
/**
 * @openapi
 * /lobby/{id}:
 *  get:
 *      summary: Strona danego Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      responses:
 *          '200':
 *              description: Strona Lobby
 *          '400':
 *              description: Nie znaleziono danego Lobby
 */
router.get("/:id", (req, res) => {
    const req_id = req.params.id;

    // Jeśli ID nie ma w lobbies, zwraca błąd 404
    if ((lobbies.has(req_id)) == false)
        // console.log("id " + req_id + " nie ma w lobbies")
        res.status(404);

    res.json(
        lobbies.get(req_id)
    )
})

// POST: Rozpoczęcie gry w lobby
/**
 * @openapi
 * /lobby/{id}/start:
 *  post:
 *      summary: Rozpoczęcie gry w danym Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      responses:
 *          '200':
 *              description: Rozpoczęcie gry w lobby
 *          '400':
 *              description: Lobby nie znaleziono
 */
router.post("/:id/start", (req, res) => {
    const id = req.params.id;
    const lobby = lobbies.get(id)

    // Rozpoczęcie gry przez lobby
    lobby.startLobbyGame();


    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

// POST: Dołączanie danego gracza do danego lobby
/**
 * @openapi
 * /lobby/{lobby_id}/join:
 *  post:
 *      summary: Dołączenie danego gracza do danego Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: lobby_id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      requestBody:
 *          description:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          player_id:
 *                              type: integer
 *      responses:
 *          '200':
 *              description: Dołączono gracza do Lobby
 *          '400':
 *              description: Nie znaleziono danego Lobby albo gracza
 */
router.post("/:lobby_id/join", (req, res) => {
    const lobby_id = req.params.lobby_id;
    const player_id = req.body.player_id;

    // Podane id lobby musi być w liście istniejących Lobby
    const lobby = lobbies.get(lobby_id);
    if (!lobby)
        res.status(404).send("Nie znaleziono danego Lobby.");

    // Podane id gracza musi być w liście zalogowanych graczy
    const player = players.get(player_id);
    console.log("PLAYER ID: " + player_id)
    console.log("PLAYER: " + player)
    if (!player)
        res.status(404).send("Nie znaleziono danego gracza.");


    // UWAGA: requestBody zakłada że ID gracza to int, ale trzeba będzie to zmienić jeśli ID gracza będzie innym typem
    // w bazie danych. Zależy w jaki sposób generujemy ID gracza, zakładam że to będzie z randomUUID() przy rejestracji, czyli string(?)


    res.json(
        lobby,
        player
    );
})

// POST: Zagranie karty przez gracza
/**
 * @openapi
 * /lobby/{id}/card:
 *  post:
 *      summary: Zagranie karty w Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      responses:
 *          '200':
 *              description: Zagranie karty w Lobby
 *          '400':
 *              description: Lobby nie znaleziono
 */
router.post("/:id/card", (req, res) => {
    const id = req.params.id;
    const lobby = lobbies.get(id)

    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

// POST: Wezwanie "UNO"
/**
 * @openapi
 * /lobby/{id}/call:
 *  post:
 *      summary: Wezwanie UNO w Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      responses:
 *          '200':
 *              description: Wezwanie UNO w Lobby
 *          '400':
 *              description: Lobby nie znaleziono
 */
router.post("/:id/call", (req, res) => {
    const id = req.params.id;
    const lobby = lobbies.get(id)

    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

// POST: Wzięcie karty ze stosu
/**
 * @openapi
 * /lobby/{id}/take:
 *  post:
 *      summary: Wzięcie karty ze stosu w Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *      responses:
 *          '200':
 *              description: Wzięcie karty ze stosu w Lobby
 *          '400':
 *              description: Lobby nie znaleziono
 */
router.post("/:id/take", (req, res) => {
    const id = req.params.id;
    const lobby = lobbies.get(id)

    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

// POST: Opuszczenie lobby
/**
 * @openapi
 * /lobby/{id}/leave:
 *  post:
 *      summary: Opuszczenie danego Lobby
 *      tags:
 *          - Lobby
 *      parameters:
 *          - name: lobby_id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego Lobby
 *          - name: player_id
 *            in: path
 *            required: true
 *            schema:
 *                type: string
 *            description: ID danego gracza
 *      responses:
 *          '200':
 *              description: Opuszczenie danego Lobbythis in
 *          '400':
 *              description: Lobby nie znaleziono
 */
router.post("/:id/leave", (req, res) => {
    const lobby_id = req.params.lobby_id;
    const player_id = req.params.player_id;
    const lobby = lobbies.get(lobby_id)
    const player = players.get(player_id)

    // Podane id lobby musi być w liście istniejących Lobby
    if ((lobbies.has(lobby_id)) == false)
        res.status(404);

    // Podane id gracza musi być w liście graczy danego Lobby    
    if (lobby.players.has(player_id) == false)
        res.status(404);


    res.json(
        lobbies.get(lobby_id),
        players.get(player_id)
    );
    // res.sendFile(
    //     path.join(import.meta.dirname, "lobby.html")
    // );
})

export default router;