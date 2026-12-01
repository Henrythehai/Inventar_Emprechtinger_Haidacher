<template>
  <div class="device-detail">
    <h2>{{ device.name }}</h2>
    <p><strong>Kategorie:</strong> {{ device.category }}</p>
    <p><strong>Standort:</strong> {{ device.location }}</p>
    <p><strong>Seriennummer:</strong> {{ device.serialNumber }}</p>
    <p>
      <strong>Status:</strong>
      <!-- immer die Klasse badge, dazu eine Klasse je nach Status (z. B. badge-defekt) -->
      <span :class="['badge', `badge-${device.status}`]">{{ device.status }}</span>
    </p>
    <p><strong>Kaufdatum:</strong> {{ device.purchaseDate }}</p>

    <div class="status-buttons">
      Status ändern:
      <button
        v-for="status in STATUSES"
        :key="status"
        type="button"
        :disabled="status === device.status"
        @click="emit('change-status', device, status)"
      >
        {{ status }}
      </button>
    </div>

    <div class="actions">
      <!-- baut die URL zum Bearbeiten, z. B. /devices/3/edit -->
      <RouterLink :to="`/devices/${device.id}/edit`">Bearbeiten</RouterLink>
      <!-- die Komponente löscht nicht selbst, sie sagt es per emit der Elternseite -->
      <button type="button" @click="emit('delete', device)">Löschen</button>
    </div>
  </div>
</template>

<script setup>
import { STATUSES } from '@/constants.js'

// das Gerät, das angezeigt wird (kommt von der Elternseite)
defineProps({
  device: { type: Object, required: true },
})

// Events, die an die Elternseite geschickt werden
const emit = defineEmits(['delete', 'change-status'])
</script>

<style scoped>
.badge {
  padding: 2px 8px;
  border-radius: 4px;
  color: white;
}

.badge-aktiv {
  background-color: #2e7d32;
}

.badge-defekt {
  background-color: #d32f2f;
}

.badge-ausgemustert {
  background-color: #757575;
}

.status-buttons {
  display: flex;
  align-items: center;
  gap: 8px;
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}
</style>
