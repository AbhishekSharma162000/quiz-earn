<script setup>
import { watch, computed } from 'vue'
import { useMatchStore } from '@/stores/matchStore'

const matchStore = useMatchStore()

const isOpen = computed(() => matchStore.isMatching || !!matchStore.matchId)
const opponent = computed(() => matchStore.opponent)

const cancelMatch = () => {
  matchStore.$reset()
}
</script>

<template>
    <v-dialog v-model="isOpen" persistent width="400">
      <v-card>
        <v-card-title>Finding an opponent...</v-card-title>
        <v-card-text>
          <v-progress-linear indeterminate color="primary" class="mb-3" />
          <p v-if="opponent">Opponent found: {{ opponent.name }}</p>
          <p v-else>Please wait, finding someone to match with...</p>
        </v-card-text>
        <v-card-actions>
          <v-btn color="error" @click="cancelMatch">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
</template>
  