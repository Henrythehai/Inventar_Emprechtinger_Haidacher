<template>
  <div class="device-stats">
    <div>
      <strong>{{ devices.length }}</strong>
      <span>Gesamt</span>
    </div>
    <div v-for="item in countsByStatus" :key="item.status">
      <strong>{{ item.count }}</strong>
      <span>{{ item.status }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { STATUSES } from '@/constants.js'

// props in einer Variable speichern, weil wir sie im Script brauchen
const props = defineProps({
  devices: { type: Array, required: true },
})

// für jeden Status ein Eintrag, z. B. { status: 'aktiv', count: 4 }
const countsByStatus = computed(() =>
  STATUSES.map((status) => ({
    status: status,
    count: props.devices.filter((device) => device.status === status).length,
  })),
)
</script>

<style scoped>
/* vier Kästchen nebeneinander */
.device-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.device-stats div {
  padding: 8px 10px;
  background-color: var(--hover);
  border-radius: var(--radius-small);
}

.device-stats strong {
  display: block;
  font-size: 20px;
}

.device-stats span {
  font-size: 12px;
  color: var(--muted);
}
</style>
