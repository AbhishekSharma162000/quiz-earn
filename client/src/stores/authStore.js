// stores/authStore.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
    state: () => ({
      user: null,
      token: null,
      error: null,
      loading: false,
    }),
    actions: {
      async loginWithEmail(email, password) {
        this.loading = true
        this.error = null
        try {
          const res = await axios.post('/api/v1/auth/login', { email, password })
          this.user = res.data.user
          this.token = res.data.token
        //   localStorage.setItem('token', this.token)
          localStorage.setItem('user', JSON.stringify(res.data.user))
          localStorage.setItem('token', res.data.token)
        } catch (err) {
          this.error = err.response?.data?.message || 'Login failed'
        } finally {
          this.loading = false
        }
      },
      async signupWithEmail({ name, email, password }) {
        this.loading = true
        this.error = null
        try {
          const res = await axios.post('/api/v1/auth/register', {
            name,
            email,
            password
          })
          this.user = res.data.user
          this.token = res.data.token
        //   localStorage.setItem('token', this.token)
           // ✅ Save both user and token to localStorage
    localStorage.setItem('user', JSON.stringify(res.data.user))
    localStorage.setItem('token', res.data.token)
        } catch (err) {
          console.error('Signup error:', err.response?.data || err.message) // 🔍 Add this
          this.error = err.response?.data?.message || 'Signup failed'
        } finally {
          this.loading = false
        }
      }
      
      
    }
  })  