import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import QuizPage from '@/pages/QuizPage.vue'
import ResultPage from '@/pages/ResultPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import AccountPage from '@/pages/AccountPage.vue'
import AddFundsPage from '@/pages/AddFundsPage.vue'
import LoginSignupPage from '@/pages/LoginSignupPage.vue'
import QuizRoomPage from '@/pages/QuizRoomPage.vue'

const routes = [
    { path: '/', name: 'Home', component: HomePage },
    { path: '/dashboard', name: 'Dashboard', component: DashboardPage },
    { path: '/account', name: 'Account', component: AccountPage },
    { path: '/add-funds', name: 'AddFunds', component: AddFundsPage },
    { path: '/login', name: 'LoginSignup', component: LoginSignupPage },
    { path: '/quiz/:matchId', name: 'QuizRoom', component: QuizRoomPage, props: true },
    { path: '/results/:matchId', name: 'Result', component: ResultPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router