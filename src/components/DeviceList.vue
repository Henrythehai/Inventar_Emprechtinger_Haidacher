<template>
  <ul class="device-list">
    <li
      v-for="device in devices"
      :key="device.id"
      :class="{ active: device.id === selectedId }"
      @click="emit('select', device)"
    >
      <div>
        <strong>{{ device.name }}</strong>
        <span>{{ device.category }}, {{ device.location }}</span>
      </div>
      <!-- farbiger Punkt je nach Status -->
      <span :class="['dot', `dot-${device.status}`]" :title="device.status"></span>
    </li>
  </ul>
</template>

<script setup>
// props: Daten von der Elternseite (hier nur lesen, nicht ändern!)
defineProps({
  devices: { type: Array, required: true },
  selectedId: { type: String, default: null },
})

// emits: Events, die an die Elternseite geschickt werden
const emit = defineEmits(['select'])
</script>

<style scoped>
.device-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.device-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-small);
  cursor: pointer;
}

.device-list li:hover {
  background-color: var(--hover);
}

/* das ausgewählte Gerät */
.device-list li.active {
  background-color: var(--accent-light);
  border-color: #b5d2d8;
}

.device-list strong {
  display: block;
  font-weight: 600;
}

.device-list span {
  font-size: 13px;
  color: var(--muted);
}

.dot {
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot-aktiv {
  background-color: var(--ok);
}

.dot-defekt {
  background-color: var(--bad);
}

.dot-ausgemustert {
  background-color: var(--off);
}
</style>
