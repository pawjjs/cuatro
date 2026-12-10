<script setup>

    import { cardSymbol } from '../utils.js'

    defineProps({
        selectedCard: Object, // wybrana karta albo null
        isMyTurn: Boolean, // czy jest nasza kolej
        handCount: Number, // ile kart mamy na ręce
    })

    // wysyłamy do rodzica 3 zdarzenia
    const emit = defineEmits(['play', 'draw', 'cuatro'])

</script>



<template>

    <div class="actions">

        <!-- :disabled wyłącza przycisk kiedy nie ma wybranej karty albo to nie nasza tura -->
        <button class="main" :disabled="selectedCard === null || !isMyTurn" @click="emit('play')">
            <span v-if="selectedCard !== null">Play {{ cardSymbol(selectedCard) }}</span>
            <span v-else>Choose a card</span>
        </button>

        <button :disabled="!isMyTurn" @click="emit('draw')">Draw a card</button>

        <!-- przycisk działa kiedy zostanie nam dokładnie 1 karta -->
        <button :disabled="handCount !== 1" @click="emit('cuatro')">
            CUATRO! <br />
            (when 1 card left)
        </button>

    </div>

</template>



<style scoped>

    .actions {
        flex: none;
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: clamp(170px, 18vw, 230px);
    }

    button {
        padding: 9px;
        border-radius: 10px;
        border: 1px solid #d9d4ea;
        background: white;
    }

    .main {
        background: #7c5cc4;
        border-color: #7c5cc4;
        color: white;
        font-weight: bold;
    }

    button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

</style>
