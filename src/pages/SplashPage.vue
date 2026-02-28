<template>
  <q-page-container class="flex flex-center ">
      <!-- Loader -->
      <q-spinner-bars size="50px" color="yellow" />
  </q-page-container>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  // Redirection automatique après 2 secondes
  setTimeout(() => {
    router.replace('/login')
  }, 2000)
})
</script>

<style scoped>
</style>