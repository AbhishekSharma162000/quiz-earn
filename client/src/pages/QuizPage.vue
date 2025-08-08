<template>
    <div class="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-100 text-gray-800 p-4">
      <!-- Header -->
      <header class="bg-indigo-600 text-white text-center py-4 rounded-lg shadow mb-6">
        <h1 class="text-2xl font-bold">Quiz Time!</h1>
      </header>
  
      <!-- Question Card -->
      <div class="bg-white rounded-2xl shadow-lg p-6 max-w-3xl mx-auto">
        <p class="text-lg font-semibold text-indigo-700 mb-4">Question 2 of 10</p>
        <h2 class="text-xl font-bold mb-6 text-gray-900">
          What is the capital of France?
        </h2>
  
        <div class="grid gap-4">
          <button class="bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium py-2 px-4 rounded-xl shadow">
            A. Madrid
          </button>
          <button class="bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium py-2 px-4 rounded-xl shadow">
            B. Rome
          </button>
          <button class="bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium py-2 px-4 rounded-xl shadow">
            C. Paris
          </button>
          <button class="bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium py-2 px-4 rounded-xl shadow">
            D. Berlin
          </button>
        </div>
  
        <!-- Navigation / Progress -->
        <div class="mt-6 flex justify-between items-center">
          <span class="text-sm text-gray-500">⏳ 00:30 remaining</span>
          <button class="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 shadow">
            Next
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  
  // Will add dynamic logic and props in future steps
  </script>
  