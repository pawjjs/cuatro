<script setup>

    import { ref, watch, nextTick } from 'vue'

    const props = defineProps({
    history: Array, // np. [{ id: 1, text: 'Lena zagrała fioletową 5', color: 'fioletowy' }]
    })

    // ref="listEl" w szablonie daje dostęp do elementu HTML z listą ruchów
    const listElement = ref(null)

    // nowe ruchy dodajemy na górze listy - po każdej zmianie przewijamy w górę
    // watch uruchamia się kiedy zmienia się liczba ruchów
    watch(
        () => props.history.length,
        async () => {
        await nextTick() // czekamy, aż Vue dorysuje nowy ruch
        listElement.value.scrollTop = 0
        },
    )

</script>



<template>

    <div class="panel recent">
        <h3>History of moves</h3>

        <!-- jeden wiersz na każdy ruch -->
        <div ref="listElement" class="list scroll">
            <div v-for="record in history" :key="record.id" class="record">
            <span class="dot" :class="record.color"></span>
            <span>{{ record.text }}</span>
            </div>
        </div>
    </div>

</template>


<style scoped>

    /* panel to kolumna - tytuł (stała wysokość) i lista zajmująca resztę miejsca */
    .recent {
        display: flex;
        flex-direction: column;
        min-height: 0;
        overflow: hidden; /* przewija się tylko lista w środku a nie cały panel */
    }

    h3 {
        flex: none;
        margin: 0 0 8px 0;
        font-size: 15px;
    }

    /* flex: 1 + min-height: 0 + overflow-y: auto = lista wypełnia panel i się przewija */
    .list {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding-right: 4px;
    }

    .record {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        margin-bottom: 8px;
    }

    .dot {
        flex: none;
        width: 14px;
        height: 14px;
        border-radius: 8px;
    }

</style>
