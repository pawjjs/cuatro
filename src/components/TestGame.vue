<script setup>
function createLobby() {
  fetch("/lobby/create", {method: "POST"})
  alert("WCIŚNIĘTO PRZYCISK DO TWORZENIA LOBBY")
}

</script>

<template>
  <h1>GRA TESTOWA</h1>
  <h2>UTWÓRZ NOWE LOBBY</h2>
  <button @click="createLobby">Utwórz lobby</button>


</template>

<style>

</style>