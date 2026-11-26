<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <AppNavbar />
  <main :key="$route.fullPath" class="fade-in">
    <RouterView />
  </main>
  <AppFooter />
</template>
