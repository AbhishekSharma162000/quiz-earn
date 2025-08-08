<script setup>
const props = defineProps({
  title: String,
  subtitle: String,
  icon: String
});
</script>

<template>
  <v-card
    class="pa-4 border-card text-center bg-transparent bg-opacity-10 text-white"
    flat
  >
    <v-icon v-if="icon" size="32" class="mb-2">{{ icon }}</v-icon>
    <div class="text-subtitle-1 font-weight-bold">{{ title }}</div>
    <div class="text-caption">{{ subtitle }}</div>
  </v-card>
</template>

<style scoped>
.border-card {
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
}
</style>
