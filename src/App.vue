<script setup>
import { onMounted, onUnmounted } from 'vue'
import { ref, computed } from 'vue'
import HelloWorld from '/src/components/HelloWorld.vue'
import TestGame from '/src/components/TestGame.vue'
import NotFound from './components/NotFound.vue'

// Routing
const routes = {
  '/':HelloWorld,
  // '/lobby':Lobby
  '/test_game':TestGame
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
  <!-- Routing na wybraną stronę -->
  <component :is="currentView" />
</template>
