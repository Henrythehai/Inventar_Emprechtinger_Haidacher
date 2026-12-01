<template>
  <section class="panel device-form">
    <h2 v-if="isEdit">Gerät bearbeiten (ID {{ route.params.id }})</h2>
    <h2 v-else>Neues Gerät</h2>

    <p v-if="isLoading" class="status">Gerät wird geladen...</p>

    <!-- .prevent: Seite wird beim Absenden nicht neu geladen -->
    <form v-else @submit.prevent="saveDevice">
      <label>
        Name
        <input v-model.trim="form.name" type="text" />
        <small v-if="submitted && errors.name" class="error">{{ errors.name }}</small>
      </label>

      <label>
        Kategorie
        <select v-model="form.category">
          <option value="" disabled>Bitte wählen</option>
          <option v-for="category in CATEGORIES" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
        <small v-if="submitted && errors.category" class="error">{{ errors.category }}</small>
      </label>

      <label>
        Standort
        <input v-model.trim="form.location" type="text" />
        <small v-if="submitted && errors.location" class="error">{{ errors.location }}</small>
      </label>

      <label>
        Seriennummer
        <input v-model.trim="form.serialNumber" type="text" />
        <small v-if="submitted && errors.serialNumber" class="error">{{ errors.serialNumber }}</small>
      </label>

      <label>
        Status
        <select v-model="form.status">
          <option v-for="status in STATUSES" :key="status" :value="status">
            {{ status }}
          </option>
        </select>
      </label>

      <label>
        Kaufdatum
        <input v-model="form.purchaseDate" type="date" />
        <small v-if="submitted && errors.purchaseDate" class="error">{{ errors.purchaseDate }}</small>
      </label>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div class="actions">
        <!-- während dem Speichern gesperrt, damit man nicht doppelt klickt -->
        <button type="submit" class="btn btn-primary" :disabled="isSaving">Speichern</button>
        <RouterLink to="/" class="btn btn-secondary">Abbrechen</RouterLink>
      </div>
    </form>
  </section>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { API_URL } from '@/api.js'
import { CATEGORIES, STATUSES } from '@/constants.js'

const route = useRoute() // aktuelle URL auslesen
const router = useRouter() // zum Wechseln der Seite im Code

// Bearbeiten, wenn eine id in der URL steht (/devices/3/edit)
const isEdit = computed(() => route.params.id !== undefined)

// leeres Formular, für "Neu" und zum Zurücksetzen
const emptyForm = {
  name: '',
  category: '',
  location: '',
  serialNumber: '',
  status: 'aktiv',
  purchaseDate: '',
}

// Formulardaten: reactive Objekt (kein .value nötig), mit v-model verbunden
// { ...emptyForm } macht eine Kopie, damit emptyForm gleich bleibt
const form = reactive({ ...emptyForm })

const isLoading = ref(false)
const isSaving = ref(false)
const errorMessage = ref('')

// Fehler erst anzeigen, wenn einmal auf "Speichern" geklickt wurde
const submitted = ref(false)

// heutiges Datum als "YYYY-MM-DD", gleiches Format wie das Datumsfeld
const today = new Date().toISOString().slice(0, 10)

// computed: prüft die Eingaben, wird bei jeder Eingabe neu berechnet
const errors = computed(() => {
  const result = {}

  if (form.name === '') {
    result.name = 'Name ist ein Pflichtfeld.'
  }
  if (form.category === '') {
    result.category = 'Bitte eine Kategorie wählen.'
  }
  if (form.location === '') {
    result.location = 'Standort ist ein Pflichtfeld.'
  }
  if (form.serialNumber.length < 5) {
    result.serialNumber = 'Die Seriennummer braucht mindestens 5 Zeichen.'
  }
  if (form.purchaseDate === '') {
    result.purchaseDate = 'Kaufdatum ist ein Pflichtfeld.'
  } else if (form.purchaseDate > today) {
    result.purchaseDate = 'Das Kaufdatum darf nicht in der Zukunft liegen.'
  }

  return result
})

// gültig, wenn es keine Fehlermeldung gibt
const isValid = computed(() => Object.keys(errors.value).length === 0)

// GET: ein Gerät laden und die Werte ins Formular schreiben
const loadDevice = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''

    const response = await fetch(`${API_URL}/${route.params.id}`)

    if (!response.ok) {
      throw new Error(`Server-Fehler: ${response.status}`)
    }

    const device = await response.json()
    // alles außer der id nehmen (die id steht ja in der URL)
    const { id, ...fields } = device
    // Object.assign kopiert alle Felder ins Formular
    Object.assign(form, fields)
  } catch (error) {
    console.error('Fehler beim Laden:', error)
    errorMessage.value = 'Das Gerät konnte nicht geladen werden.'
  } finally {
    isLoading.value = false
  }
}

// POST (neues Gerät) oder PUT (Gerät bearbeiten)
const saveDevice = async () => {
  submitted.value = true

  // abbrechen, wenn das Formular Fehler hat
  if (!isValid.value) {
    return
  }

  try {
    isSaving.value = true
    errorMessage.value = ''

    // Bearbeiten: PUT /devices/:id   Neu: POST /devices
    const url = isEdit.value ? `${API_URL}/${route.params.id}` : API_URL
    const method = isEdit.value ? 'PUT' : 'POST'

    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (!response.ok) {
      throw new Error(`Server-Fehler: ${response.status}`)
    }

    // zurück zur Liste, die lädt die Daten in onMounted neu
    router.push('/')
  } catch (error) {
    console.error('Fehler beim Speichern:', error)
    errorMessage.value = 'Das Gerät konnte nicht gespeichert werden.'
  } finally {
    isSaving.value = false
  }
}

// /devices/new und /devices/:id/edit sind die GLEICHE Komponente.
// Beim Wechseln verwendet Vue sie weiter (onMounted läuft nicht nochmal),
// deshalb beobachten wir die id in der URL und setzen das Formular jedes Mal neu.
watch(
  () => route.params.id,
  () => {
    submitted.value = false
    errorMessage.value = ''
    Object.assign(form, emptyForm)

    if (isEdit.value) {
      loadDevice()
    }
  },
  { immediate: true }, // auch einmal beim Öffnen der Seite ausführen
)
</script>

<style scoped>
.device-form {
  max-width: 520px;
  padding: 28px 32px;
}

h2 {
  margin: 0 0 20px;
  font-size: 24px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Beschriftung über dem Feld */
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}

.error {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}
</style>
