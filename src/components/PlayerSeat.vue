<script setup>

    import { cardsText } from '../utils.js'

    defineProps({
        player: Object, // np. { id: 1, name: 'Alex', cardCount: 6, color: 'zolty' }
    })

</script>



<template>

    <div class="seat">
        <!-- awatar to kółko z pierwszą literą imienia
            kolor jest z player.color -->
        <div class="avatar" :class="player.color">{{ player.name[0] }}</div>

        <div>
            <div class="name">{{ player.name }}</div>
            <div class="count">{{ cardsText(player.cardCount) }}</div>

            <!-- v-if napis pokaże się kiedy gracz ma 1 lub 2 karty -->
            <div v-if="player.cardCount > 0 && player.cardCount <= 2" class="warning">
            Only {{ cardsText(player.cardCount) }}!
            </div>

        </div>
    </div>

</template>



<style scoped>

    .seat {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
    }

    .name {
        font-weight: bold;
    }

    .count {
        font-size: 13px;
        color: #6b6785;
    }

    .warning {
        font-size: 12px;
        color: #c0563a;
    }

</style>
