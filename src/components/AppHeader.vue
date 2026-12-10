<script setup>

    defineProps({
        userName: String, // nazwa zalogowanego gracza
    })

</script>



<template>

    <header class="header">
        <div class="logo">
            <strong>CUATRO</strong>
        </div>

        <!-- TODO: dodać linki do innych stron -->
        <nav>
            <a href="#" class="active">Game Lobby</a>
            <a href="#">How to play?</a>
            <a href="#">My stats</a>
        </nav>

        <div class="user">
            <span class="avatar mietowy">{{ userName[0] }}</span>
            <span>{{ userName }}</span>
        </div>
    </header>

</template>



<style scoped>

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex: none; /* nagłówek nigdy nie zmienia rozmiaru */
        background: white;
        border-bottom: 1px solid #e6e3f1;
        padding: 8px 20px;
    }

    .logo {
        display: flex;
        align-items: baseline;
        gap: 8px;
        color: #7c5cc4;
        font-size: 18px;
    }

    nav {
        display: flex;
        gap: 24px;
    }

    nav a {
        text-decoration: none;
        color: #6b6785;
    }

    nav a.active {
        color: #7c5cc4;
        font-weight: bold;
    }

    .user {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: bold;
    }

    .avatar {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

</style>
