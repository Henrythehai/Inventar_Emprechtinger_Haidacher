<template>
  <h2>Seite nicht gefunden</h2>
  <p>Die Adresse <code>{{ route.fullPath }}</code> gibt es nicht.</p>
  <RouterLink to="/">Zurück zur Geräteliste</RouterLink>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>
