import { defineStore } from 'pinia'
import axios from 'axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null, // Holds user data from backend
    loading: false,
    error: null
  }),

  actions: {
    async fetchUserInfo() {
      const storedUser = JSON.parse(localStorage.getItem('user'))
      if (!storedUser || !storedUser.id) return

      this.loading = true
      this.error = null

      try {
        const res = await axios.get(`/api/v1/users/${storedUser.id}`)
        this.userInfo = res.data
      } catch (err) {
        console.error('Failed to fetch user info:', err)
        this.error = err.response?.data?.message || 'Error fetching user info'
      } finally {
        this.loading = false
      }
    },

    setUserInfo(data) {
      this.userInfo = data
    },

    clearUser() {
      this.userInfo = null
      localStorage.removeItem('user')
    }
  }
})
