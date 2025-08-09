<script setup>
import { ref, onMounted } from 'vue'
import QuizCard from '../components/QuizCard.vue'
import CardStat from '../components/CardStat.vue'
import { useRouter } from 'vue-router'
import { useMatchStore } from '@/stores/matchStore'
import MatchmakingDialog from '@/components/MatchmakingDialog.vue'
import axios from 'axios'
import { useUserStore } from '@/stores/userStore'
import { storeToRefs } from 'pinia'

const matchStore = useMatchStore()
const userStore = useUserStore()

const router = useRouter()
const user = {
  name: 'Abhishek',
  balance: '₹0.00',
  earned: '₹0.00',
  correctAnswers: 0,
  accuracy: '0.0%'
};

onMounted(() => {
  userStore.fetchUserInfo()
})

const { userInfo } = storeToRefs(userStore)

const accountpage = () => {
  router.push({name: 'Account'})
}

const waitForOpponent = async (matchId) => {
  let interval
  return new Promise((resolve, reject) => {
    interval = setInterval(async () => {
      try {
        const res = await axios.get(`/api/v1/matchmaking/status/${matchId}`)
        if (res.data.status === 'ready') {
          clearInterval(interval)
          resolve(res.data)
        }
      } catch (err) {
        clearInterval(interval)
        reject(err)
      }
    }, 2000)
  })
}

const startQuiz = async ({ category, prize }) => {
  const user = JSON.parse(localStorage.getItem('user'))

  if (!user || !user.id) {
    alert('Please login to start a quiz.')
    return
  }

   // Ensure balance is up-to-date
   await userStore.fetchUserInfo()
  const balance = userStore.userInfo?.balance ?? 0

  if (balance < prize) {
    alert(`Insufficient balance to join quiz. Required: ₹${prize.toFixed(2)}, Available: ₹${balance.toFixed(2)}`)
    return
  }

  try {
    const res = await matchStore.findMatch({
      userId: user.id,
      category,
      entryFee: prize
    })

    const matchId = matchStore.matchId

    if (!matchId) {
      alert('Match ID not received. Please try again.')
      return
    }

    await waitForOpponent(matchId)

    router.push({ name: 'QuizRoom', params: { matchId } })

  } catch (error) {
    const message = error.response?.data?.message || error.message || 'An error occurred'
    alert(message)
  }
}

const getInitials = (name) => {
  if (!name) return ''
  const parts = name.trim().split(' ')
  if (parts.length === 1) {
    return parts[0][0].toUpperCase()
  }
  return (parts[0][0] + parts[1][0]).toUpperCase()
}


</script>

<template>
  <v-app class="dashboard-bg">
    <!-- App Bar -->
    <v-app-bar flat color="transparent" class="text-white px-4">
      <v-toolbar-title class="font-weight-bold">
         QuizEarn
      </v-toolbar-title>
      <v-spacer />
      <v-chip class="mr-2" color="white" text-color="black" size="small">
        ₹{{ userInfo?.balance?.toFixed(2) ?? '0.00' }}
      </v-chip>
      <v-avatar color="white" size="32">
        <span class="text-black font-weight-bold" style="cursor: pointer" @click="accountpage()">{{ getInitials(userInfo?.name || '') }}</span>
      </v-avatar>
    </v-app-bar>

    <v-main>
      <v-container class="text-center text-white py-12">
        <!-- Welcome -->
        <h2 class="text-h5 font-weight-bold mb-1">
          Welcome back, {{ userInfo?.name || '' }}! 🎯
        </h2>
        <p class="text-subtitle-2 mb-10">Ready to earn some money? Let’s test your knowledge!</p>

        <!-- Stats Row -->
        <v-row justify="center" class="mb-10" dense>
          <v-col cols="6" sm="3" md="2">
            <CardStat :title="`₹${(userInfo?.balance ?? 0).toFixed(2)}`"  subtitle="Current Balance" />
          </v-col>
          <v-col cols="6" sm="3" md="2">
            <CardStat :title="`₹${(userInfo?.earned ?? 0).toFixed(2)}`" subtitle="Total Earned" />
          </v-col>
          <v-col cols="6" sm="3" md="2">
            <CardStat title="0" subtitle="Correct Answers" />
          </v-col>
          <v-col cols="6" sm="3" md="2">
            <CardStat title="0.0%" subtitle="Accuracy" />
          </v-col>
        </v-row>

        <!-- Quiz Categories -->
        <h3 class="text-h6 font-weight-bold mb-6">Choose Your Category</h3>
        <v-row justify="center" class="mb-8" dense>
          <v-col cols="12" sm="6" md="3">
            <QuizCard icon="mdi-earth" title="General Knowledge" subtitle="Test your knowledge on a wide range of topics from history to current events." :prize="2000" @start-quiz="startQuiz" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <QuizCard icon="mdi-movie-open" title="Movies" subtitle="Lights, camera, action! Test your knowledge of films and cinema." :prize="20" @start-quiz="startQuiz" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <QuizCard icon="mdi-flask" title="Science" subtitle="Explore the wonders of physics, chemistry, biology and more." :prize="40" @start-quiz="startQuiz" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <QuizCard icon="mdi-soccer" title="Sports" subtitle="From football to cricket, test your sports knowledge here." :prize="100" @start-quiz="startQuiz" />
          </v-col>
        </v-row>

        <!-- Bottom Options -->
        <!--<v-row justify="center" class="mb-4" dense>
          <v-col cols="12" sm="4" md="3">
            <QuizCard icon="mdi-trophy-outline" title="Leaderboard" subtitle="See how you rank against other players." />
          </v-col>
          <v-col cols="12" sm="4" md="3">
            <QuizCard icon="mdi-chart-line" title="Your Progress" subtitle="Track your performance and earnings." />
          </v-col>
          <v-col cols="12" sm="4" md="3">
            <QuizCard icon="mdi-gift-outline" title="Refer Friends" subtitle="Code: REF1234567891XXXXWWWR" />
          </v-col>
        </v-row>-->
      </v-container>
    </v-main>
  </v-app>
    <!-- 👇 Add matchmaking dialog just before closing </v-app> -->
    <MatchmakingDialog />
</template>

<style scoped>
.dashboard-bg {
  background: linear-gradient(to bottom right, #6d6de7, #d96dd2);
  min-height: 100vh;
}
</style>