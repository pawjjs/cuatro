<script setup>

    import { ref } from 'vue'
    import GameTable from '../components/GameTable.vue'
    import PlayerHand from '../components/PlayerHand.vue'
    import ActionPanel from '../components/ActionPanel.vue'
    import RoomInfo from '../components/RoomInfo.vue'
    import RoomHistory from '../components/RoomHistory.vue'
    import RoomChat from '../components/RoomChat.vue'
    import { cardSymbol } from '../utils.js'


    const props = defineProps({
        myName: String,
    }) 


    // --------------------------------------------------------------
    // DANE TESTOWE NA SZTYWNO
    // TODO: zmienić na dane z backendu (WebSocket + REST API)

    const isMyTurn = ref(true)

    // inni gracze (bez nas)
    const players = ref([
        { id: 1, name: 'Player1', cardCount: 6, color: 'zolty' },
        { id: 2, name: 'Player2', cardCount: 2, color: 'brzoskwiniowy' },
        { id: 3, name: 'Player3', cardCount: 5, color: 'mietowy' },
        { id: 4, name: 'Player4', cardCount: 4, color: 'fioletowy' },
        { id: 5, name: 'Player5', cardCount: 3, color: 'turkusowy' },
    ])

    // nasze karty
    const hand = ref([
        { id: 1, color: 'fioletowy', value: '2' },
        { id: 2, color: 'mietowy', value: '7' },
        { id: 3, color: 'brzoskwiniowy', value: 'skip' },
        { id: 4, color: 'fioletowy', value: '7' },
        { id: 5, color: 'zolty', value: 'draw2' },
        { id: 6, color: 'mietowy', value: 'reverse' },
        { id: 7, color: 'specjalna', value: 'wild' },
    ])

    const topCard = ref({ id: 100, color: 'fioletowy', value: '5' }) // karta na stosie odrzucania
    const currentColor = ref('fioletowy')
    const drawCount = ref(58)
    const selectedCard = ref(null) // null = żadna karta nie jest wybrana

    const history = ref([
        { id: 1, text: 'Player1 played X', color: 'fioletowy' },
        { id: 2, text: 'Player2 played Y', color: 'mietowy' },
        { id: 3, text: 'Player3 played Z', color: 'brzoskwiniowy' },
    ])

    const messages = ref([
        { id: 1, author: 'Player1', text: 'Message 1' },
        { id: 2, author: 'Player3', text: 'Message 2' },
    ])
    // ------------------------------------------------------------

    

    // FUNKCJE - uruchamiają się kiedy komponent-dziecko wyśle zdarzenie
    // pobrać z logiki gry 


    // użytkownik kliknął kartę w ręce
    function selectCard(card) {
        selectedCard.value = card
    }

    // użytkownik kliknął "Play card"
    function playCard() {
        const card = selectedCard.value

        // TODO: tutaj wysłać do backendu
        // sprawdzić czy ruch jest poprawny, zwrócić nowy stan gry (topCard, currentColor, hand, history, isMyTurn, drawCount)

        topCard.value = card
        if (card.color !== 'specjalna') {
            currentColor.value = card.color // TODO: przy kartach dzikich gracz powinien móc wybrać kolor
        }

        // filter() zostawia w ręce wszystkie karty OPRÓCZ zagranej
        hand.value = hand.value.filter(function (c) {
            return c.id !== card.id
        })

        // unshift() dodaje nowy ruch na początek w historii
        history.value.unshift({
            id: Date.now(),
            text: props.myName + ' played ' + cardSymbol(card),
            color: card.color,
        })

        selectedCard.value = null
    }

    // losowa karta - tylko do demonstracji, kolory i wartości to nazwy
    // z plików w public/cards (np. turkusowy_skip_01.png)
    function randomCard() {
        const colors = ['fioletowy', 'mietowy', 'brzoskwiniowy', 'zolty', 'turkusowy']
        const values = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'skip', 'reverse', 'draw2']

        // Math.random() daje liczbę od 0 do 1, mnożymy ją przez długość tablicy
        // i zaokrąglamy w dół Math.floor()
        const color = colors[Math.floor(Math.random() * colors.length)]
        const value = values[Math.floor(Math.random() * values.length)]

        return { id: Date.now(), color: color, value: value }
    }

    // użytkownik kliknął Draw a card
    function drawCard() {
        // TODO: backend powinien odesłać prawdziwą kartę (/api/lobby/:id/take)
        hand.value.push(randomCard())
        drawCount.value = drawCount.value - 1
    }

    // użytkownik kliknął "CUATRO"
    function callCuatro() {
        // TODO: /api/lobby/:id/call
        alert('CUATRO!')
    }

    // użytkownik wysłał wiadomość na czacie
    function sendMessage(text) {
        // TODO: wysłać przez WebSocket
        messages.value.push({ id: Date.now(), author: props.myName, text: text })
    }

</script>



<template>

    <div class="room">
        <div class="top">
            <h1>
            Name of the room
                <span class="badge">private/public</span>
            </h1>
          <button>Leave the room</button>
        </div>

        <div class="layout">

            <!-- LEWA KOLUMNA - stół i nasze karty -->
            <div class="left">

                <!-- w <template> używamy nazwy propsów (:top-card) a w komponencie (topCard) -->
                <GameTable
                    :players="players"
                    :top-card="topCard"
                    :current-color="currentColor"
                    :draw-count="drawCount"
                    :turn-text="isMyTurn ? 'Your turn, ' + myName + '!' : 'Wait for your turn...'"
                />

                <div class="panel bottom">
                    <PlayerHand
                    :player-name="myName"
                    :hand="hand"
                    :selected-card="selectedCard"
                    @select="selectCard"
                    />
                    <ActionPanel
                    :selected-card="selectedCard"
                    :is-my-turn="isMyTurn"
                    :hand-count="hand.length"
                    @play="playCard"
                    @draw="drawCard"
                    @cuatro="callCuatro"
                    />
                </div>

            </div>

            <!-- PRAWA KOLUMNA - informacje o pokoju historia ruchów i czat -->
            <div class="right">

                <RoomInfo code="ABCDEF" rules="Classic rules / No stacking +2" />
                
                <RoomHistory :history="history" />
                <RoomChat :messages="messages" @send="sendMessage" />

            </div>

        </div>
    </div>

</template>



<style scoped>

    /* widok to siatka z dwoma wierszami: tytuł (auto) i reszta miejsca dla kolumn z grą.
       Wysokość dostaje z App.vue, więc zawsze mieści się w oknie. */
    .room {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto minmax(0, 1fr);
        gap: 8px;
        padding: 12px 16px;
    }

    .top {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    h1 {
        font-size: 20px;
        margin: 0;
    }

    .badge {
        background: white;
        border: 1px solid #e6e3f1;
        border-radius: 12px;
        padding: 2px 10px;
        font-size: 11px;
        font-weight: normal;
        vertical-align: middle;
    }

    .top button {
        padding: 6px 14px;
        border-radius: 10px;
        border: 1px solid #d9d4ea;
        background: white;
    }

    /* dwie kolumny 
        lewa elastyczna 
        prawa ma szerokość zależną od okna (250-340px)
        istnieje 1 wiersz o wysokości całego widoku. */
    .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) clamp(250px, 24vw, 340px);
        grid-template-rows: minmax(0, 1fr);
        gap: 12px;
        min-height: 0;
    }

    /* LEWA kolumna
        PlayerHand tyle ile potrzebuje (auto) a GameTable całe pozostałe wolne miejsce (1fr) */
    .left {
        display: grid;
        grid-template-columns: minmax(500px, 1fr); /* bez tego kolumna siatki rozciągała się do szerokości zawartości i wypychała całą lewą stronę pod prawą kolumnę. */
        grid-template-rows: minmax(250px, 1fr) auto;
        gap: 12px;
        min-height: 0;
        min-width: 0;
    }

    /* PRAWA kolumna
        RoomInfo ma rozmiar auto a RoomHistory i RoomChat dzielą resztę po równo: 
        (1 kolumna (1 fraction) i 2 wiersze (1 fraction każdy)) 
    */
    .right {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px;
        min-height: 0;
        min-width: 0;
    }

    /* dolny panel
        karty po lewej
        przyciski po prawej */
    .bottom {
        min-width: 0;
        display: flex;
        gap: 16px;
        align-items: flex-start;
    }

    .bottom > :first-child {
        flex: 1;
        min-width: 0; /* pozwala kartom się przewijać zamiast rozpychać panel */
    }

</style>
