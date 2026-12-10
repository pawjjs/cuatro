<script setup>

    import { cardSymbol, colorLabels } from '../utils.js'

    // props = dane, które komponent dostaje od rodzica
    defineProps({
        card: Object, // np. { id: 1, color: 'fioletowy', value: '7' }
        selected: { type: Boolean, default: false }, // czy karta jest wybrana
    })

    // adres obrazka karty
    // położenie: client/public/cards/
    // nazwa: color_value_01.png np. fioletowy_7_01.png
    function cardImage(card) {
        return '/cards/' + card.color + '_' + card.value + '_01.png'
    }

</script>



<template>

    <!-- klasa selected dodaje się tylko jeśli selected jest true -->
    <div class="card"">

        <!-- :src ustawia adres obrazka na podstawie koloru i wartości karty -->
        <img :src="cardImage(card)" :alt="colorLabels[card.color] + ' ' + cardSymbol(card)" :class="{ selected: selected }"/>

    </div>

</template>



<style scoped>

    .card {
        position: relative;
        /* --card-w jest z style.css i zależy od wysokości okna */
        height: 150px;
        width: 75px;
        transition: transform 0.25s;
    }

    img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 8px;
        border: 1px solid #e6e3f1;
    }

    .selected {
        border-radius: 8px;
        border: 2px solid #7c5cc4;
        transform: translateY(-12px);
    }

</style>
