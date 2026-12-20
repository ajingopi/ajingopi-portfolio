<script setup lang="ts">
import { ref } from 'vue'
import RolesPanel from './components/RolesPanel.vue'

const lang = ref<'EN' | 'DE'>('DE')
</script>

<template>
  <v-app>
    <v-main class="pa-6">
      <div class="d-flex justify-center mb-6 ga-2">
        <v-btn @click="lang = 'EN'">English</v-btn>
        <v-btn @click="lang = 'DE'">Deutsch</v-btn>
      </div>

      <RolesPanel :lang="lang" />
    </v-main>
  </v-app>
</template>

<style scoped></style>
