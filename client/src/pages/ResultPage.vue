<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const matchId = route.params.matchId
const results = ref(null)
const loading = ref(true)
let pollInterval = null

const fetchResults = async () => {
  try {
    const token = localStorage.getItem('token')
    const res = await axios.get(`/api/v1/matchmaking/${matchId}/results`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    results.value = res.data
    loading.value = false

    // Stop polling if match is finished
    if (res.data.status === 'finished') {
      clearInterval(pollInterval)
    }
  } catch (err) {
    console.error(err)
    clearInterval(pollInterval)
    router.push({ name: 'Dashboard' }) // fallback if error
  }
}

onMounted(() => {
  fetchResults()
  pollInterval = setInterval(fetchResults, 3000) // every 3s
})

onBeforeUnmount(() => {
  clearInterval(pollInterval)
})

const goToDashboard = () => {
  router.push({ name: 'Dashboard' })
}
</script>

<template>
  <div class="pa-4 text-center">
    <h2 class="mb-4">Quiz Results</h2>

    <div v-if="loading">
      <p>Loading results...</p>
    </div>

    <div v-else>
      <!-- Show player vs opponent -->
      <p class="text-h6 mb-4">
        You ({{ results.playerName }}) vs {{ results.opponentName }}
      </p>

      <!-- If still waiting for opponent -->
      <div v-if="results.status === 'waiting_for_opponent'">
        ⏳ Waiting for opponent to finish...
      </div>

      <div v-else>
        <!-- Scores with color coding -->
        <p :class="[
            results.playerScore > results.opponentScore ? 'text-success' :
            results.playerScore < results.opponentScore ? 'text-error' : 'text-info'
          ]">
          <strong>Your Score:</strong> {{ results.playerScore }}
        </p>

        <p :class="[
            results.opponentScore > results.playerScore ? 'text-success' :
            results.opponentScore < results.playerScore ? 'text-error' : 'text-info'
          ]">
          <strong>{{ results.opponentName }}'s Score:</strong> {{ results.opponentScore }}
        </p>

        <!-- Winner text -->
        <p v-if="results.winnerId === results.playerId" class="text-success text-h5">🏆 You Won!</p>
        <p v-else-if="results.winnerId === null" class="text-info text-h5">🤝 It's a Draw!</p>
        <p v-else class="text-error text-h5">😢 You Lost</p>
      </div>

      <!-- Go to dashboard button -->
      <v-btn color="primary" class="mt-6" @click="goToDashboard">
        Go to Dashboard
      </v-btn>
    </div>
  </div>
</template>