<template>
  <div class="device-detail">
    <p class="category">{{ device.category }}</p>
    <h2>{{ device.name }}</h2>

    <!-- dl = Liste mit Begriff (dt) und Wert (dd) -->
    <dl class="facts">
      <div>
        <dt>Standort</dt>
        <dd>{{ device.location }}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>
          <!-- immer die Klasse badge, dazu eine Klasse je nach Status (z. B. badge-defekt) -->
          <span :class="['badge', `badge-${device.status}`]">{{ device.status }}</span>
        </dd>
      </div>
      <div>
        <dt>Seriennummer</dt>
        <dd class="serial">{{ device.serialNumber }}</dd>
      </div>
      <div>
        <dt>Kaufdatum</dt>
        <dd>{{ device.purchaseDate }}</dd>
      </div>
    </dl>

    <p class="label">Status ändern</p>
    <div class="status-buttons">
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
      <RouterLink :to="`/devices/${device.id}/edit`" class="btn btn-primary">Bearbeiten</RouterLink>
      <!-- die Komponente löscht nicht selbst, sie sagt es per emit der Elternseite -->
      <button type="button" class="btn btn-danger" @click="emit('delete', device)">Löschen</button>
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
.category {
  margin: 0 0 4px;
  color: var(--muted);
}

h2 {
  margin: 0 0 20px;
  font-size: 28px;
}

/* zwei Spalten mit den Angaben */
.facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 28px;
  margin: 0 0 24px;
}

.facts dt {
  margin-bottom: 3px;
  font-size: 13px;
  color: var(--muted);
}

.facts dd {
  margin: 0;
  font-weight: 500;
}

.serial {
  font-family: 'IBM Plex Mono', monospace;
}

.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
}

.badge-aktiv {
  background-color: var(--ok-bg);
  color: var(--ok);
}

.badge-defekt {
  background-color: var(--bad-bg);
  color: var(--bad);
}

.badge-ausgemustert {
  background-color: var(--off-bg);
  color: var(--off);
}

.label {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
}

/* die drei Status-Buttons als ein zusammenhängender Umschalter */
.status-buttons {
  display: inline-flex;
  border: 1px solid var(--line);
  border-radius: var(--radius-small);
  overflow: hidden;
}

.status-buttons button {
  font: inherit;
  font-size: 14px;
  padding: 8px 14px;
  border: none;
  background-color: white;
  color: var(--text);
  cursor: pointer;
}

.status-buttons button + button {
  border-left: 1px solid var(--line);
}

.status-buttons button:hover {
  background-color: var(--hover);
}

/* aktueller Status: gesperrt und hervorgehoben */
.status-buttons button:disabled {
  background-color: var(--accent-light);
  color: var(--accent);
  font-weight: 600;
  cursor: default;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}
</style>
