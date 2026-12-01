<template>
  <section class="panel not-found">
    <h2>Seite nicht gefunden</h2>
    <p>Die Adresse <code>{{ route.fullPath }}</code> gibt es nicht.</p>
    <RouterLink to="/" class="btn btn-primary">Zurück zur Geräteliste</RouterLink>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.not-found {
  max-width: 520px;
  padding: 28px 32px;
}

h2 {
  margin-top: 0;
}

p {
  color: var(--muted);
}
</style>
