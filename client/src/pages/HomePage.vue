<script setup>
import CardStat from '../components/CardStat.vue'
import router from '../router';

const loginPage = () => {
    router.push('/login')
}
</script>

<template>
  <v-app class="custom-bg">
    <!-- Top Bar -->
    <v-app-bar flat class="bg-transparent text-white">
      <v-toolbar-title class="font-weight-bold text-h6">QuizEarn</v-toolbar-title>
      <v-spacer />
      <v-btn variant="outlined" color="white" class="font-weight-bold" @click="loginPage()">
        Login to Start
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="text-center text-white py-16">
        <!-- Hero -->
        <h1 class="text-h3 font-weight-bold mb-2">Test Your Knowledge,</h1>
        <h2 class="text-h4 font-weight-bold mb-4 gradient-text">Earn Real Cash</h2>
        <p class="text-subtitle-1 mb-1">Answer questions correctly and earn money instantly.</p>
        <p class="text-subtitle-1 mb-10">No tricks, no gimmicks – just pure knowledge rewards.</p>

        <!-- Stats -->
        <v-row justify="center" align="center" class="mb-8" dense>
          <v-col cols="12" sm="4" md="2">
            <CardStat title="₹50,000+" subtitle="Total Paid Out" />
          </v-col>
          <v-col cols="12" sm="4" md="2">
            <CardStat title="10,000+" subtitle="Active Players" />
          </v-col>
          <v-col cols="12" sm="4" md="2">
            <CardStat title="1,500+" subtitle="Questions" />
          </v-col>
        </v-row>

        <!-- CTA -->
        <v-btn class="cta-button mb-10" size="large" rounded>
          ▶ Start Quiz & Earn Money
        </v-btn>

        <!-- Categories -->
        <v-row justify="center" align="center" class="mb-16" dense>
          <v-col cols="12" sm="4" md="2">
            <CardStat icon="mdi-earth" title="General Knowledge" subtitle="150 questions" />
          </v-col>
          <v-col cols="12" sm="4" md="2">
            <CardStat icon="mdi-flask" title="Science" subtitle="200 questions" />
          </v-col>
          <v-col cols="12" sm="4" md="2">
            <CardStat icon="mdi-soccer" title="Sports" subtitle="180 questions" />
          </v-col>
          <v-col cols="12" sm="4" md="2">
            <CardStat icon="mdi-movie-open" title="Movies" subtitle="120 questions" />
          </v-col>
        </v-row>

        <!-- How It Works -->
        <v-sheet class="how-it-works py-10 px-4 mx-auto rounded-lg" max-width="900">
          <h2 class="text-h5 font-weight-bold mb-6 text-white">How It Works</h2>
          <v-row justify="center" align="center" dense>
            <v-col cols="12" sm="4" md="3">
              <CardStat icon="mdi-play-circle-outline" title="1. Choose & Play" subtitle="Select a quiz category and start answering questions" />
            </v-col>
            <v-col cols="12" sm="4" md="3">
              <CardStat icon="mdi-check-bold" title="2. Answer Correctly" subtitle="Earn ₹2 for each correct answer you give" />
            </v-col>
            <v-col cols="12" sm="4" md="3">
              <CardStat icon="mdi-cash-fast" title="3. Get Paid" subtitle="Withdraw earnings to your UPI instantly" />
            </v-col>
          </v-row>
        </v-sheet>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.custom-bg {
  background: linear-gradient(135deg, #b56ce2, #6d6de7);
  min-height: 100vh;
}

.gradient-text {
  background: linear-gradient(to right, #fbc02d, #ff9100);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cta-button {
  background: linear-gradient(to right, #fbc02d, #00e676);
  color: white;
  font-weight: bold;
  text-transform: none;
  padding-left: 24px;
  padding-right: 24px;
}

.how-it-works {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
</style>
