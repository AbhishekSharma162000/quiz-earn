import { defineStore } from 'pinia'

export const useQuizStore = defineStore('quiz', {
  state: () => ({
    currentQuestionIndex: 0,
    selectedAnswers: [],
    score: 0,
    questions: [],
  }),
  actions: {
    setQuestions(payload) {
      this.questions = payload
    },
    selectAnswer(answer) {
      this.selectedAnswers[this.currentQuestionIndex] = answer
    },
    nextQuestion() {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex++
      }
    },
    calculateScore() {
      let count = 0
      this.questions.forEach((q, i) => {
        if (q.correct === this.selectedAnswers[i]) {
          count++
        }
      })
      this.score = count
    },
    resetQuiz() {
      this.currentQuestionIndex = 0
      this.selectedAnswers = []
      this.score = 0
    }
  }
})