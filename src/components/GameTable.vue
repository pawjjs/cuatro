<script setup>

    import PlayerSeat from './PlayerSeat.vue'
    import UnoCard from './UnoCard.vue'
    import { colorLabels } from '../utils.js'

    defineProps({
        players: Array, // inni gracze (bez nas)
        topCard: Object, // ostatnio zagrana karta {}
        currentColor: String, // aktualnie grany kolor
        drawCount: Number, // ile kart zostało w stosie do dobierania
        turnText: String, // napis na dole "Your turn" / "XYZ's turn"
    })

    const BackCard = { color: 'standard', value: 'back' } // karta do stosu dobierania


</script>



<template>

    <div class="panel game-table">
        <!-- v-for robi jeden <PlayerSeat> dla każdego gracza z tablicy players
            :key musi być unikalne - dzięki temu Vue wie, który element jest który -->
        <div class="seats">
            <PlayerSeat v-for="p in players" :key="p.id" :player="p" />
        </div>

        <div class="table">
            <div class="color-label">Color: {{ colorLabels[currentColor] }}</div>

            <div class="piles">

                <div class="pile">
                    <!-- TODO: zmienić na back_of_card.png -->
                    <UnoCard :card="BackCard" />
                    <small>Draw pile - {{ drawCount }}</small> 
                </div>

                <div class="pile">

                    <UnoCard :card="topCard" />
                    <small>Game pile</small>

                </div>

            </div>

        </div>

        <div class="turn">{{ turnText }}</div>
    </div>

</template>



<style scoped>

    /*  panel to kolumna: 
        gracze
        stół (rozciąga się na wolne miejsce)
        pasek
    */
    .game-table {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-height: 0;
        overflow: hidden; /* nic nie wylewa się poza panel */
    }

    .seats {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;
        gap: 8px 16px;
    }

    .table {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: #efeaf9;
        border-radius: 100px;
        padding: 8px 24px;
    }

    .color-label {
        background: white;
        border-radius: 20px;
        padding: 3px 12px;
        font-size: 12px;
    }

    .piles {
        display: flex;
        justify-content: center;
        gap: 40px;
    }

    .pile {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
    }

    .pile small {
        font-size: 12px;
    }

    .turn {
        flex: none;
        background: #ece7f8;
        border-radius: 20px;
        padding: 8px;
        text-align: center;
        font-weight: bold;
    }

</style>

