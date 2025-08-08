// stores/matchStore.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useMatchStore = defineStore('match', {
  state: () => ({
    matchId: null
  }),

  actions: {
    async findMatch({ userId, category }) {
      const res = await axios.post('/api/v1/matchmaking/join', {
        userId,
        category
      })

      if (res.data.matchId) {
        this.matchId = res.data.matchId // ✅ Store the matchId
      } else {
        throw new Error('Match ID missing from server response')
      }

      return res.data
    }
  }
})