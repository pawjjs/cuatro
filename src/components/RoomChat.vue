<script setup>

    import { ref, watch, nextTick, onMounted } from 'vue'

    const props = defineProps({
        messages: Array, // np. [{ id: 1, author: 'Player1', text: 'Hello!' }]
    })

    const emit = defineEmits(['send'])

    // ref() robi zmienną reaktywną - kiedy się zmienia Vue samo odświeża widok
    // w skrypcie wartość czytamy i zmieniamy przez .value
    const text = ref('')

    // ref="listElement" w szablonie daje dostęp do elementu HTML z listą wiadomości
    const listElement = ref(null)

    // przewija listę wiadomości na sam dół
    function scrollToBottom() {
        listElement.value.scrollTop = listElement.value.scrollHeight
    }

    // za każdym razem kiedy zmienia się liczba wiadomości przewijamy chat na sam dół
    // nextTick() czeka, aż Vue dorysuje nową wiadomość
    watch(
        () => props.messages.length,
        async () => {
        await nextTick()
        scrollToBottom()
        },
    )

    // po wyświetleniu czatu też zaczynamy od dołu
    onMounted(scrollToBottom)

    function sendMessage() {
        // trim() usuwa spacje z początku i końca - nie da się wysłać pustej wiadomości
        if (text.value.trim() === '') { return }
        emit('send', text.value)
        text.value = '' // czyścimy pole po wysłaniu
    }

</script>

<template>

    <div class="panel chat">
        <h3>Chat</h3>

        <div ref="listElement" class="messages scroll">
            <div v-for="m in messages" :key="m.id" class="message">
            <strong>{{ m.author }}</strong>
            <div>{{ m.text }}</div>
            </div>
        </div>

        <!-- v-model łączy pole input ze zmienną text w obie strony
            @keyup.enter = wyślij po kliknięciu Enter -->
        <div class="write">
            <input v-model="text" placeholder="Napisz wiadomość..." @keyup.enter="sendMessage" />
            <button @click="sendMessage">Wyślij</button>
        </div>
    </div>

</template>



<style scoped>

    /* panel to kolumna - tytuł, lista wiadomości (zajmuje resztę miejsca), pole do pisania */
    .chat {
        display: flex;
        flex-direction: column;
        min-height: 0;
        overflow: hidden; /* przewija się tylko lista wiadomości a nie cały panel */
    }

    h3 {
        flex: none;
        margin: 0 0 8px 0;
        font-size: 15px;
    }

    .messages {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding-right: 4px;
        margin-bottom: 8px;
    }

    .message {
        font-size: 13px;
        margin-bottom: 8px;
    }

    .write {
        flex: none;
        display: flex;
        gap: 8px;
    }

    input {
        flex: 1;
        min-width: 0;
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid #d9d4ea;
    }

    input:focus {
        outline: none;
        border: 2px solid #7c5cc4;
    }

    .write button {
        padding: 7px 12px;
        border-radius: 8px;
        border: none;
        background: #7c5cc4;
        color: white;
    }

</style>
