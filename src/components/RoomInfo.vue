<script setup>

    // w skrypcie propsy czytamy przez "props." a w <template> przez samą nazwę np {{ code }}
    const props = defineProps({
        code: String, // kod pokoju
        rules: String,
    })

    // kopiuje kod pokoju do schowka
    function copyCode() {
        navigator.clipboard.writeText(props.code)
    }

</script>



<template>

    <div class="panel info">
        <h3>Our room</h3>

        <div class="code-box">
            <div>
                <small>Room code</small>
                <div class="code">{{ code }}</div>
            </div>
            <button @click="copyCode">Copy</button>
        </div>

        <p class="rules">{{ rules }}</p>
    </div>

</template>



<style scoped>

    .info {
        flex: none; /* ten panel ma stałą wysokość, resztę miejsca dostają ruchy i czat */
    }

    h3 {
        margin: 0 0 8px 0;
        font-size: 15px;
    }

    .code-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f6f5fb;
        border-radius: 10px;
        padding: 6px 10px;
    }

    .code {
        font-weight: bold;
        font-size: 16px;
    }

    .code-box button {
        padding: 5px 10px;
        border-radius: 8px;
        border: 1px solid #d9d4ea;
        background: white;
    }

    .rules {
        font-size: 12px;
        color: #6b6785;
        margin: 8px 0 0 0;
    }

</style>
