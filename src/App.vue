<script setup>
import { onMounted, onUnmounted } from 'vue'
import { ref, computed } from 'vue'
import HelloWorld from '/src/components/HelloWorld.vue'
import NotFound from './components/NotFound.vue'

// const pathname = window.location.pathname
// let socket


const routes = {
  '/':HelloWorld,
  '/lobby':Lobby
}
const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

const currentView = computed(() => {
  return routes[currentPath.value.slice(1) || '/'] || NotFound
})

// if (pathname === '/') {
//   document.title = 'Strona główna'
// } else if (pathname === '/lobby' || pathname === '/lobby/create') {
//   document.title = 'Strona lobby o ID ()'
// } else {
//   document.title = ''
// }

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
  <component :is="currentView" />

  <!-- <main v-if="pathname === '/'">
    <h1>Strona główna</h1>
    <p>Tu będzie m.in. lista lobby</p>
  </main>
  <main v-else-if="pathname === '/lobby' || pathname === '/lobby/create'">
    <h1>Strona lobby</h1>
    <p>Tu będzie gra (albo lobby przed wejściem do gry?)</p>
  </main>
  <p v-else-if="pathname === '/login'">STRONA LOGOWANIA</p>
  <p v-else-if="pathname === '/register'">STRONA REJESTRACJI</p> -->
</template>
