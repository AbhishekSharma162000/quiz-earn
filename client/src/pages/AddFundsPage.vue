  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

const router = useRouter()
  const tab = ref('add')
  const addAmount = ref('')
  const upiId = ref('')
  const withdrawAmount = ref('')
  const withdrawUpi = ref('')
  
  // Placeholder submit functions
  const submitAddFunds = () => {
    alert(`Add ₹${addAmount.value} to ${upiId.value}`)
  }
  
  const submitWithdraw = () => {
    alert(`Withdraw ₹${withdrawAmount.value} to ${withdrawUpi.value}`)
  }

  const goBack = () => router.back()
  </script>

<template>
    <v-app style="background-color: transparent;">
      <!-- Top App Bar with Back Button -->
      <v-app-bar app flat color="transparent" class="px-4">
        <v-btn icon @click="goBack">
          <v-icon color="white">mdi-arrow-left</v-icon>
        </v-btn>
      </v-app-bar>
  
      <v-main>
        <v-container class="py-10">
          <v-row justify="center">
            <v-col cols="12" md="6">
              <v-card class="pa-6 text-white" color="rgba(255,255,255,0.05)" flat>
                <!-- Tabs -->
                <v-tabs v-model="tab" background-color="transparent" grow>
                  <v-tab value="add">Add Funds</v-tab>
                  <v-tab value="withdraw">Withdraw</v-tab>
                </v-tabs>
  
                <v-divider class="my-4"></v-divider>
  
                <!-- Tab Content -->
                <v-window v-model="tab">
                  <!-- Add Funds Tab -->
                  <v-window-item value="add">
                    <v-form @submit.prevent="submitAddFunds">
                      <v-text-field
                        v-model="addAmount"
                        label="Amount (₹)"
                        type="number"
                        min="1"
                        outlined
                        dense
                        class="mb-4"
                        required
                      />
                      <v-text-field
                        v-model="upiId"
                        label="UPI ID"
                        placeholder="yourname@upi"
                        outlined
                        dense
                        class="mb-6"
                        required
                      />
                      <v-btn color="primary" type="submit" block>
                        Add Funds
                      </v-btn>
                    </v-form>
                  </v-window-item>
  
                  <!-- Withdraw Tab -->
                  <v-window-item value="withdraw">
                    <v-form @submit.prevent="submitWithdraw">
                      <v-text-field
                        v-model="withdrawAmount"
                        label="Amount (₹)"
                        type="number"
                        min="1"
                        outlined
                        dense
                        class="mb-4"
                        required
                      />
                      <v-text-field
                        v-model="withdrawUpi"
                        label="UPI ID"
                        placeholder="yourname@upi"
                        outlined
                        dense
                        class="mb-6"
                        required
                      />
                      <v-btn color="error" type="submit" block>
                        Withdraw
                      </v-btn>
                    </v-form>
                  </v-window-item>
                </v-window>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </v-main>
    </v-app>
  </template>
  
<style scoped>
    .v-tab {
    text-transform: none;
    font-weight: 500;
    }

    .custom-background {
    background-color: #121212; /* dark theme background */
    min-height: 100vh;
    }
</style>