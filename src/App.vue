<script setup>
import { onMounted, onUnmounted } from 'vue'
import { ref, computed } from 'vue'

import NotFound from './components/NotFound.vue'

import AppHeader from './components/AppHeader.vue'
import RoomView from './views/RoomView.vue'

// TODO: dane mają być z serwera
// userName, roomId, players, topCard, currentColor, drawCount, 
// isMyTurn, myHand, messages itd

const userName = 'Alex' // nazwa na sztywno


// Routing
const routes = {
  '/': RoomView, 
  // TODO: stworzyć i dodać pozostałe widoki
  // '/lobbylist': RoomListView,
  // '/login': LoginView,
  // 'register': RegisterView,
  // '/how-to-play': HowToPlayView,
}
const currentPath = ref(window.location.pathname)
const currentView = computed(() => {
  return routes[currentPath.value] || NotFound
})


// WebSocket
let socket
onMounted(() => {
  socket = new WebSocket('ws://localhost:3000')
  socket.onopen = () => console.log('hello')
  socket.onmessage = (event) => console.log(event.data)
})

onUnmounted(() => {
  socket?.close()
})

</script>



<template>
  
  <div class="app">
    <AppHeader :user-name="userName" />

    <!-- Routing na wybraną stronę -->
    <component :is="currentView" class="main" :my-name="userName"/>

  </div>

</template>


<style scoped>

  /* aplikacja ma wysokość okna - 100vh (nie zależy od html/body/#app)
    dwa wiersze siatki - nagłówek (auto) i widok pokoju (reszta)
    minmax(0, 1fr) - zajmuje resztę miejsca, pozwala zmniejszyć się do 0 */
  .app {
    height: 100vh;
    height: 100dvh;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    overflow: hidden;
  }

  .main {
    min-height: 0;
  }

</style>
