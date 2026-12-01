<template>
  <div class="master-detail">
    <!-- MASTER: Liste mit allen Geräten -->
    <section class="panel master">
      <div class="master-head">
        <h2>Geräte</h2>
        <span class="count">{{ filteredDevices.length }} von {{ devices.length }}</span>
      </div>

      <!-- v-show versteckt nur mit CSS, das Element bleibt im DOM -->
      <button type="button" class="stats-toggle" @click="showStats = !showStats">
        {{ showStats ? 'Statistik ausblenden' : 'Statistik anzeigen' }}
      </button>
      <DeviceStats v-show="showStats" :devices="devices" />

      <!-- Suche und Filter: v-model verbindet die Felder mit den refs -->
      <div class="toolbar">
        <input v-model="search" type="search" placeholder="Suche nach Name" />
        <select v-model="statusFilter">
          <option value="">Alle Status</option>
          <option v-for="status in STATUSES" :key="status" :value="status">
            {{ status }}
          </option>
        </select>
      </div>

      <!-- Laden, Fehler oder Liste anzeigen -->
      <p v-if="isLoading" class="status">Daten werden geladen...</p>
      <p v-else-if="errorMessage" class="status error">{{ errorMessage }}</p>
      <p v-else-if="filteredDevices.length === 0" class="status">Keine Geräte gefunden.</p>
      <DeviceList
        v-else
        :devices="filteredDevices"
        :selected-id="selectedDevice?.id"
        @select="selectDevice"
      />
    </section>

    <!-- DETAIL: das ausgewählte Gerät -->
    <section class="panel detail">
      <p v-if="actionError" class="status error">{{ actionError }}</p>
      <DeviceDetail
        v-if="selectedDevice"
        :device="selectedDevice"
        @delete="deleteDevice"
        @change-status="changeStatus"
      />
      <p v-else class="empty">Wähle links ein Gerät aus, um die Details zu sehen.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { API_URL } from '@/api.js'
import { STATUSES } from '@/constants.js'
import DeviceList from '@/components/DeviceList.vue'
import DeviceDetail from '@/components/DeviceDetail.vue'
import DeviceStats from '@/components/DeviceStats.vue'

// reaktive Variablen
const devices = ref([])
const selectedDevice = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const search = ref('')
const statusFilter = ref('')
const actionError = ref('') // Fehler beim Löschen oder Status ändern
const showStats = ref(false)

// computed: wird automatisch neu berechnet, wenn sich devices, search oder statusFilter ändern
const filteredDevices = computed(() => {
  const term = search.value.trim().toLowerCase()

  return devices.value.filter((device) => {
    const matchesSearch = device.name.toLowerCase().includes(term)
    const matchesStatus = statusFilter.value === '' || device.status === statusFilter.value
    return matchesSearch && matchesStatus
  })
})

// watch: wenn das ausgewählte Gerät nicht mehr in der gefilterten Liste ist,
// wird die Auswahl gelöscht
watch(filteredDevices, (newList) => {
  if (selectedDevice.value && !newList.some((d) => d.id === selectedDevice.value.id)) {
    selectedDevice.value = null
  }
})

// GET: alle Geräte vom Server laden
const fetchDevices = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''

    const response = await fetch(API_URL)

    // response.ok ist nur bei Status 200-299 true
    if (!response.ok) {
      throw new Error(`Server-Fehler: ${response.status}`)
    }

    // JSON umwandeln und ins Array speichern
    devices.value = await response.json()
  } catch (error) {
    console.error('Fehler beim Laden:', error)
    errorMessage.value = 'Die Geräte konnten nicht geladen werden. Läuft der Server?'
  } finally {
    // läuft immer, egal ob Erfolg oder Fehler
    isLoading.value = false
  }
}

// DELETE: wird aufgerufen, wenn DeviceDetail "delete" schickt
const deleteDevice = async (device) => {
  // confirm() fragt im Browser nach (OK / Abbrechen)
  if (!confirm(`Gerät "${device.name}" wirklich löschen?`)) {
    return
  }

  try {
    actionError.value = ''

    const response = await fetch(`${API_URL}/${device.id}`, { method: 'DELETE' })

    if (!response.ok) {
      throw new Error(`Server-Fehler: ${response.status}`)
    }

    // Gerät aus dem Array entfernen (nicht alles neu laden)
    devices.value = devices.value.filter((d) => d.id !== device.id)
    selectedDevice.value = null
  } catch (error) {
    console.error('Fehler beim Löschen:', error)
    actionError.value = 'Das Gerät konnte nicht gelöscht werden.'
  }
}

// PATCH: nur den Status von einem Gerät ändern
const changeStatus = async (device, status) => {
  try {
    actionError.value = ''

    const response = await fetch(`${API_URL}/${device.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: status }),
    })

    if (!response.ok) {
      throw new Error(`Server-Fehler: ${response.status}`)
    }

    // der Server schickt das geänderte Gerät zurück
    const updatedDevice = await response.json()

    // altes Gerät im Array ersetzen -> Liste und Details passen sich automatisch an
    const index = devices.value.findIndex((d) => d.id === updatedDevice.id)
    devices.value[index] = updatedDevice
    selectedDevice.value = updatedDevice
  } catch (error) {
    console.error('Fehler beim Ändern des Status:', error)
    actionError.value = 'Der Status konnte nicht geändert werden.'
  }
}

// wird aufgerufen, wenn DeviceList "select" schickt
const selectDevice = (device) => {
  selectedDevice.value = device
}

// Lifecycle-Hook: Daten laden, sobald die Seite angezeigt wird
onMounted(() => {
  fetchDevices()
})
</script>

<style scoped>
/* links die Liste (feste Breite), rechts die Details (Rest) */
.master-detail {
  display: grid;
  grid-template-columns: minmax(280px, 380px) 1fr;
  gap: 28px;
  align-items: start;
}

.master {
  padding: 20px;
}

.master-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.master-head h2 {
  margin: 0;
  font-size: 18px;
}

.count {
  font-size: 13px;
  color: var(--muted);
}

.stats-toggle {
  font: inherit;
  font-size: 13px;
  padding: 0;
  margin: 8px 0 10px;
  border: none;
  background: none;
  color: var(--accent);
  cursor: pointer;
}

.toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.toolbar input {
  flex: 1;
  min-width: 0;
}

.detail {
  padding: 28px 32px;
}

/* Handy: Liste und Details untereinander */
@media (max-width: 760px) {
  .master-detail {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
