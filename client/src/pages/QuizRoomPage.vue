<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const matchId = route.params.matchId
const playerId = ref(JSON.parse(localStorage.getItem('user'))?.id)

const questions = ref([])
const currentIndex = ref(0)
const timer = ref(15)
const playerAnswers = ref([])

let countdownInterval

const fetchQuestions = async () => {
  const res = await axios.get(`/api/v1/matchmaking/${matchId}/questions`)

  // Map DB structure → UI-friendly format + answer key
  questions.value = res.data.map(q => ({
    id: q.id,
    text: q.question,
    options: [q.optionA, q.optionB, q.optionC, q.optionD],
    correctAnswer: q.correctAnswer // must exist in DB
  }))
}

const startCountdown = () => {
  timer.value = 15
  countdownInterval = setInterval(() => {
    timer.value--
    if (timer.value <= 0) {
      submitAnswer(null) // auto move if time runs out
    }
  }, 1000)
}

const submitAnswer = (answer) => {
  clearInterval(countdownInterval)

  playerAnswers.value.push({
    questionId: questions.value[currentIndex.value].id,
    selectedAnswer: answer,
    correctAnswer: questions.value[currentIndex.value].correctAnswer
  })

  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
    startCountdown()
  } else {
    finishQuiz()
  }
}

const finishQuiz = async () => {
  try {
    await axios.post(
      `/api/v1/matchmaking/${matchId}/submit`,
      { answers: playerAnswers.value },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}` // ✅ send JWT
        }
      }
    )

    router.push({
      name: 'Result',
      params: {matchId: matchId }
    })
  } catch (err) {
    console.error("Error submitting quiz:", err)

    router.push({
      name: 'Result', // fixed to match your route name casing
      params: { matchId: matchId }
    })
  }
}



onMounted(async () => {
  await fetchQuestions()
  if (questions.value.length > 0) startCountdown()
})
</script>

<template>
  <div class="quiz-room pa-4">
    <h2 class="mb-4">Question {{ currentIndex + 1 }} of {{ questions.length }}</h2>

    <v-card class="mb-4 pa-4" elevation="4">
      <p class="text-h6">{{ questions[currentIndex]?.text }}</p>
    </v-card>

    <v-row dense>
      <v-col cols="12" v-for="option in questions[currentIndex]?.options" :key="option">
        <v-btn
          block
          color="primary"
          @click="submitAnswer(option)"
        >
          {{ option }}
        </v-btn>
      </v-col>
    </v-row>

    <div class="mt-4">
      <p class="text-subtitle1">Time left: {{ timer }}s</p>
      <v-progress-linear
        :value="(timer / 15) * 100"
        height="8"
        color="deep-purple-accent-4"
      ></v-progress-linear>
    </div>
  </div>
</template>
