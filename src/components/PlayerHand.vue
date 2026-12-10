<script setup>

    import { ref, watch, nextTick } from 'vue'
    import UnoCard from './UnoCard.vue'
    import { cardsText } from '../utils.js'

    const props = defineProps({
        playerName: String,
        hand: Array, // nasze karty
        selectedCard: Object, // wybrana karta albo null
    })

    // emit to wysyłanie informacji w górę do rodzica
    // pzrekazujemy rodzicowi że użytkownik kliknął kartę
    const emit = defineEmits(['select'])

    // ref="cardsEl" w szablonie daje nam dostęp do elementu HTML z kartami
    // dzięki temu możemy go przewijać z kodu (cardsEl.value.scrollLeft)
    const cardsEl = ref(null)

    // do przewijania kart w ręku gracza
    // watch uruchamia funkcję za każdym razem kiedy zmienia się liczba kart
    watch(
        () => props.hand.length,
        async (newLength, oldLength) => {
            if (newLength > oldLength) {
                await nextTick() // czekamy aż Vue dorysuje nową kartę
                cardsEl.value.scrollLeft = cardsEl.value.scrollWidth
            }
        },
    )

    // kółko myszy przewija karty w poziomie
    function scrollWithWheel(event) {
        cardsEl.value.scrollLeft += event.deltaY
    }

</script>



<template>

    <div>
        <div class="header">
            <strong>{{ playerName }} (You)</strong>
            <span class="badge">{{ cardsText(hand.length) }}</span>
        </div>

        <!-- karty ustawiają się w rzędzie
            jeśli jest za mało miejsca pojawia się scrollbar -->
        <div ref="cardsEl" class="cards scroll" @wheel.prevent="scrollWithWheel">

            <div v-for="card in hand" :key="card.id" @click="emit('select', card)">
            <UnoCard
                :card="card"
                :selected="selectedCard !== null && selectedCard.id === card.id"
            />
            </div>

        </div>
    </div>

</template>



<style scoped>

    .header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 4px;
    }

    .badge {
        background: #efeaf9;
        border-radius: 10px;
        padding: 2px 8px;
        font-size: 12px;
    }

    /* stała wysokość: karta (proporcje 2:3) + miejsce na uniesienie karty u góry (22px)
       + miejsce na pasek przewijania (14px) */
    .cards {
        display: flex;
        gap: 6px;
        padding: 22px 4px 0 4px;
        height: calc(var(--card-w) * 1.5 + 36px);
        overflow-x: auto;
        overflow-y: hidden;
    }

    /* ostatnia karta jest zawsze widoczna w całości */
    .cards > div:last-child {
        flex: none;
    }

    /* najechanie myszą unosi kartę */
    .cards > div:hover {
        transform: translateY(-8px);
    }

</style>
