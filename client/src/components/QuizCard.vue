<script setup>
const props = defineProps({
  title: String,
  subtitle: String,
  icon: String,
  prize: Number
});
</script>

<template>
  <v-card class="pa-4 text-white bg-transparent bg-opacity-10 text-center rounded-lg" flat  style="border: 1.5px solid white; backdrop-filter: blur(6px);" >
    <!-- Prize Tag -->
    <div class="mb-2 font-weight-bold" style="color: gold; font-size: 14px;">
      Prize: ₹{{ prize && prize.toFixed(2) }}
    </div>

    <v-icon size="36" class="mb-2">{{ icon }}</v-icon>
    <div class="text-subtitle-1 font-weight-bold mb-2">{{ title }}</div>
    <div class="text-caption mb-4">{{ subtitle }}</div>
    <v-btn  class="gradient-btn" @click="$emit('start-quiz', { category: title, prize })"
 v-if="title.includes('Knowledge') || title.includes('Movies') || title.includes('Science') || title.includes('Sports')" size="small" >
      Start Quiz
    </v-btn>
  </v-card>
</template>

<style scoped>
.gradient-btn {
  background: linear-gradient(90deg, #2196F3, #21CBF3); /* blue gradient */
  font-weight: 600;
  text-transform: none;
  /* border-radius: 24px; */
  padding: 6px 16px;
  transition: background 0.3s ease;
}

.gradient-btn:hover {
  background: linear-gradient(90deg, #1E88E5, #00ACC1);
}
</style>

