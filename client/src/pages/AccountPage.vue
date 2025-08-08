<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const user = {
  name: 'Abhishek Sharma',
  email: 'unlimitedtosong16@gmail.com',
  balance: '₹0.00',
  earned: '₹2.00',
  referralCode: 'REF715491108535XWaMR',
  stats: {
    correctAnswers: 0,
    totalQuizzes: 7,
    accuracy: '0.0%',
    totalQuestions: 70
  },
  recentQuizzes: [
    { correct: 0, earned: '₹0.00', date: '8/2/2025' },
    { correct: 0, earned: '₹0.00', date: '8/2/2025' },
    { correct: 0, earned: '₹0.00', date: '8/2/2025' },
    { correct: 0, earned: '₹0.00', date: '8/2/2025' }
  ]
};

const addFunds = () => {
  router.push({ name: 'AddFunds' })
}

const goBack = () => router.back()

</script>

<template>
  <v-app class="account-bg">
    <!-- App Bar -->
    <v-app-bar flat color="transparent" class="text-white px-4">
        <v-btn icon @click="goBack">
            <v-icon color="white">mdi-arrow-left</v-icon>
        </v-btn>
      
      <v-spacer />
      <v-chip class="mr-2" color="white" text-color="black" size="small">
        ₹10.00
      </v-chip>
      <v-avatar color="white" size="32">
        <span class="text-black font-weight-bold">AS</span>
      </v-avatar>
    </v-app-bar>

    <v-main>
  <v-container class="py-10">
    <!-- Profile Header -->
    <v-row justify="center" class="mb-6">
  <v-col cols="12" md="8">
    <v-card class="pa-6 text-white" flat color="rgba(255,255,255,0.1)">
      <v-row align="center" justify="space-between">
        
        <!-- Left: Avatar and User Info -->
        <v-col class="d-flex" cols="auto">
          <v-avatar size="70" class="mr-4" color="white">
            <span class="text-black font-weight-bold text-h6">AS</span>
          </v-avatar>

          <div class="d-flex flex-column text-left">
            <div class="font-weight-bold text-subtitle-1">{{ user.name }}</div>
            <div class="text-caption mb-2">{{ user.email }}</div>
            <div>
              <v-chip class="mr-2 mb-2" color="white" text-color="black" size="small">
                <span class="font-weight-bold">{{ user.balance }}</span>&nbsp;Balance
              </v-chip>
              <v-chip class="mb-2" color="white" text-color="black" size="small">
                <span class="font-weight-bold">{{ user.earned }}</span>&nbsp;Total Earned
              </v-chip>
            </div>
          </div>
        </v-col>

        <!-- Right: Add Funds Button -->
        <v-col class="text-right" cols="auto">
          <v-btn color="primary" class="text-white" size="small" @click="addFunds">
            Add Funds
          </v-btn>
        </v-col>

      </v-row>
    </v-card>
  </v-col>
</v-row>


    <!-- Main Content -->
    <v-row justify="center" dense>
      <!-- Left Column: Performance Stats + Refer Friends -->
      <v-col cols="12" sm="6" md="4">

        <!-- Performance Stats -->
        <v-card flat class="pa-4 text-white mb-4" color="rgba(255,255,255,0.1)">
          <h4 class="text-subtitle-1 font-weight-bold mb-4 text-left">📊 Performance Stats</h4>
          <v-container class="pa-0" fluid>
            <v-row dense class="gap-3">
              <v-col cols="6">
                <div class="rounded-lg pa-3 text-center">
                  <div class="text-h6 font-weight-bold">{{ user.stats.correctAnswers }}</div>
                  <div class="text-caption">Correct Answers</div>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="rounded-lg pa-3 text-center">
                  <div class="text-h6 font-weight-bold">{{ user.stats.totalQuizzes }}</div>
                  <div class="text-caption">Quizzes Taken</div>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="rounded-lg pa-3 text-center">
                  <div class="text-h6 font-weight-bold">{{ user.stats.accuracy }}</div>
                  <div class="text-caption">Accuracy</div>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="rounded-lg pa-3 text-center">
                  <div class="text-h6 font-weight-bold">{{ user.stats.totalQuestions }}</div>
                  <div class="text-caption">Total Questions</div>
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-card>

        <!-- Refer Friends -->
        <v-card flat class="pa-4 text-white" color="rgba(255,255,255,0.1)">
          <h4 class="text-subtitle-1 font-weight-bold mb-2 text-left">🎁 Refer Friends</h4>
          <div class="mb-2">Share your referral code and earn rewards when friends join!</div>
          <v-text-field
            v-model="user.referralCode"
            hide-details
            dense
            outlined
            class="bg-white text-black"
            readonly
          />
        </v-card>
      </v-col>

      <!-- Right Column: Recent Quizzes + Payout History -->
      <v-col cols="12" sm="6" md="4">
        <!-- Recent Quizzes -->
        <v-card elevation="3" class="pa-4 text-white mb-4" color="rgba(255,255,255,0.1)">
          <h4 class="text-subtitle-1 font-weight-bold mb-4 text-left">📝 Recent Quizzes</h4>
          <v-list style="background-color: transparent; " class="text-white">
            <div v-for="(quiz, i) in user.recentQuizzes" :key="i" class="mb-3">
                <v-list-item
                    class="rounded-lg elevation-1 p-3 text-left"
                    color="white"
                >
                    <template v-slot:title>
                    <span class="font-weight-bold">{{ quiz.correct }}/10 correct</span>
                    </template>

                    <template v-slot:subtitle>
                    <span>Earned {{ quiz.earned }}</span>
                    </template>

                    <template v-slot:append>
                    <span class="text-caption">{{ quiz.date }}</span>
                    </template>
                </v-list-item>
            </div>
          </v-list>
        </v-card>

        <!-- Payout History -->
        <v-card flat class="pa-4 text-white" color="rgba(255,255,255,0.1)">
          <h4 class="text-subtitle-1 font-weight-bold mb-2 text-left">💸 Payout History</h4>
          <div>No payouts yet</div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</v-main>

  </v-app>
</template>

<style scoped>
.account-bg {
  background: linear-gradient(to bottom right, #6d6de7, #d96dd2);
  min-height: 100vh;
}
</style>