<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import useFormValidator from '@/composables/useFormValidator'
import { useRouter } from 'vue-router'

const router = useRouter()

const authStore = useAuthStore()
const activeTab = ref('login')

// Fields
const name = ref('')
const email = ref('')
const password = ref('')

// Form models
const loginForm = { email, password }
const getSignupForm = () => ({
  name: name.value,
  email: email.value,
  password: password.value
})


// Validators
const {
  errors: loginErrors,
  validateForm: validateLoginForm,
} = useFormValidator(['email', 'password'])

const {
  errors: signupErrors,
  validateForm: validateSignupForm,
} = useFormValidator(['name', 'email', 'password'])

// Actions
const login = async () => {
  if (validateLoginForm(loginForm)) {
    await authStore.loginWithEmail(email.value, password.value)
    
    if(authStore.error) {
        alert(authStore.error)
    } else {
        // alert('Login successful')
        router.push('/dashboard')
    }
  }
}

const signup = async () => {
  const form = getSignupForm()
  if (validateSignupForm(form)) {
    await authStore.signupWithEmail(form)

    // ✅ Only show alert if there is an error
    if (authStore.error) {
      alert(authStore.error)
    } else {
    //   alert('Signup successful')
      router.push('/dashboard')
      // redirect user to /dashboard or /home if needed
    }
  }
}


</script>


<template>
  <v-app class="login-bg">
    <v-btn icon to="/" class="mb-4" variant="text" color="white">
      <v-icon>mdi-arrow-left</v-icon>
    </v-btn>

    <v-main>
      <v-container class="d-flex align-center justify-center" style="min-height: 100vh">
        <v-card width="400" class="pa-6 glass-card">
          <h2 class="text-h5 text-center font-weight-bold white--text mb-4">Welcome to QuizEarn</h2>

          <v-tabs v-model="activeTab" align-tabs="center" class="white--text mb-4" slider-color="white">
            <v-tab class="white--text" value="login">Login</v-tab>
            <v-tab class="white--text" value="signup">Sign Up</v-tab>
          </v-tabs>

          <v-window v-model="activeTab">
            <v-window-item value="login">
              <v-text-field
                v-model="email"
                label="Email"
                variant="outlined"
                color="white"
                :error-messages="loginErrors.email"
              />
              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                variant="outlined"
                color="white"
                :error-messages="loginErrors.password"
              />
              <v-btn block color="success" class="font-weight-bold" @click="login">Login</v-btn>
            </v-window-item>

            <v-window-item value="signup">
              <v-text-field
                v-model="name"
                label="Name"
                variant="outlined"
                color="white"
                :error-messages="signupErrors.name"
              />
              <v-text-field
                v-model="email"
                label="Email"
                variant="outlined"
                color="white"
                :error-messages="signupErrors.email"
              />
              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                variant="outlined"
                color="white"
                :error-messages="signupErrors.password"
              />
              <v-btn block color="primary" class="font-weight-bold" @click="signup">Sign Up</v-btn>
            </v-window-item>
          </v-window>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>


<style scoped>
.login-bg {
  background: linear-gradient(135deg, #8e44ad, #2980b9);
  color: white;
}

.glass-card {
  backdrop-filter: blur(10px);
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
}

/* Force text, icon, and labels in inputs to be white */
.v-text-field input {
  color: white !important;
}
.v-text-field label {
  color: white !important;
}
.v-icon,
.v-label,
.v-input__icon {
  color: white !important;
}
</style>
