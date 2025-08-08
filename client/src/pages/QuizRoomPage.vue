<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const matchId = route.params.matchId
</script>

<template>
  <h1>Welcome to quiz room!</h1>
  <p>Match ID: {{ matchId }}</p>
</template>
