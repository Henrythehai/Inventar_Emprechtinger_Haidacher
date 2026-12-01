# DOKU – Geräteverwaltung (SWP Vue-Projekt)

## Verlauf

### W1A – Git, json-server, Daten
- Git-Repository angelegt, json-server installiert (`npm run server`, Port 3000).
- `db.json` mit 6 Beispielgeräten.
- Konzepte: Client-Server-Architektur, REST-Endpunkte, npm-Scripts.

### W1B – Router und Layout
- Routen `/`, `/devices/new`, `/devices/:id/edit`; App.vue mit Navigation und `<RouterView />`.
- Platzhalter: DevicesView, DeviceFormView (erkennt Bearbeiten-Modus über `route.params.id`).
- Konzepte: Vue Router, RouterLink, RouterView, Routenparameter, useRoute, computed, v-if/v-else.

### W2A – Master-Detail mit Testdaten
- DevicesView: Liste links, Details rechts, aktive Zeile markiert, leerer Zustand.
- Konzepte: ref, v-for + :key, :class, @click, v-if/v-else, Arrow Functions.

### W2B – Komponenten
- Neue Komponenten: DeviceList (props: devices, selectedId; emit: select), DeviceDetail (props: device).
- DevicesView hält die Daten und reicht sie per Props weiter.
- Konzepte: Komponenten, defineProps, defineEmits, Optional Chaining.

### W3A – Daten per fetch laden
- `api.js` mit API_URL; DevicesView lädt Geräte per GET in `onMounted`.
- Lade- und Fehleranzeige (`isLoading`, `errorMessage`).
- Konzepte: fetch, async/await, try/catch/finally, response.ok, onMounted, v-else-if.

### W3B – Suche und Filter
- Suchfeld (Name) und Status-Dropdown; `filteredDevices` als computed.
- `constants.js` mit CATEGORIES und STATUSES.
- Konzepte: v-model, computed, v-for bei option, Array.filter.

### W4A – Formular und Anlegen
- DeviceFormView mit Formular (reactive), Speichern per POST, danach `router.push('/')`.
- Konzepte: reactive, v-model (.trim) bei input/select/date, @submit.prevent, fetch POST, :disabled, useRouter.

### W4B – Validierung
- Regeln: Pflichtfelder, Seriennummer ≥ 5 Zeichen, Kaufdatum nicht in der Zukunft.
- `errors` und `isValid` als computed, Anzeige nach erstem Speichern-Versuch (`submitted`).
- Konzepte: Formular-Validierung, computed, v-if.

### W5A – Bearbeiten
- DeviceDetail: Link „Bearbeiten“ → `/devices/:id/edit`.
- DeviceFormView lädt Gerät per GET by id, speichert per PUT (neu weiterhin POST).
- `watch` auf `route.params.id`, weil Vue die Komponente zwischen /new und /:id/edit wiederverwendet.
- Konzepte: Routenparameter, fetch GET by id, PUT, watch (immediate), :to, Destructuring/Spread.

### W5B – Löschen
- DeviceDetail: Button „Löschen“ → `emit('delete', device)`.
- DevicesView: `deleteDevice` mit confirm, DELETE-Request, lokales Entfernen per filter, `actionError`.
- Konzepte: Emits mit Parameter, fetch DELETE, Array.filter.

### W6A – Status ändern
- DeviceDetail: Status-Badge (farbig per :class) und Status-Buttons → `emit('change-status', device, status)`.
- DevicesView: `changeStatus` mit PATCH, ersetzt das Gerät im Array.
- Konzepte: fetch PATCH, :class (Array-Syntax), :disabled, Emit mit mehreren Parametern.

### W6B – Statistik und watch
- Neue Komponente DeviceStats (props: devices; computed countsByStatus), ein-/ausblendbar mit v-show.
- watch auf filteredDevices: Auswahl wird aufgehoben, wenn das Gerät ausgefiltert wird.
- Konzepte: v-show vs. v-if, computed mit Props, watch.

### W7A – 404 und README
- NotFoundView + Catch-all-Route `/:pathMatch(.*)*`.
- README mit Projektbeschreibung und Startanleitung.
- Konzepte: Catch-all-Route, Reihenfolge der Routen.

### W7B – Endkontrolle
- Gesamttest aller Funktionen, Produktions-Build (`npm run build`) erfolgreich.
- Maturastoff-Übersicht ergänzt.

### Umbau – SQLite statt json-server
- json-server und `db.json` entfernt, eigenes Backend in `server/server.js` (Express + SQLite über `node:sqlite`).
- Gleiche REST-Endpunkte wie vorher (`/devices`, Port 3000), darum bleibt das Frontend gleich.
- Tabelle `devices` wird beim Start angelegt und mit 6 Beispielgeräten gefüllt; die Datenbank-Datei wird nicht committed.
- Konzepte: SQL (CREATE TABLE, SELECT, INSERT, UPDATE, DELETE), Prepared Statements mit `?`, Express-Routen, CORS.

## Maturastoff-Übersicht

Wo welcher Maturastoff im Projekt steht (Dateien unter `src/`).

| Maturastoff | Datei / Stelle | Schritt |
|---|---|---|
| Komponenten | `DeviceList.vue`, `DeviceDetail.vue`, `DeviceStats.vue` | W2B, W6B |
| Props | `defineProps` in DeviceList, DeviceDetail, DeviceStats | W2B, W6B |
| Emits | `defineEmits` + `emit('select')`, `emit('delete')`, `emit('change-status')` | W2B, W5B, W6A |
| v-for + :key | Liste, Select-Optionen, Status-Buttons, Statistik | W2A, W3B, W4A, W6A |
| v-if / v-else-if / v-else | Detail vs. leer, Laden/Fehler, Fehlermeldungen | W2A, W3A, W4B |
| v-show | Statistik ein/aus | W6B |
| v-model (.trim) | Suche, Filter, Formularfelder | W3B, W4A |
| v-bind (`:`) | `:class` aktiv/Badge, `:disabled`, `:to`, Props | W2A, W4A, W5A, W6A |
| v-on (`@`) | `@click`, `@submit.prevent`, `@select`, `@delete` | W2A, W4A |
| ref | fast alle Zustände | ab W2A |
| reactive | `form` in DeviceFormView | W4A |
| computed | `isEdit`, `filteredDevices`, `errors`, `isValid`, `countsByStatus` | W1B, W3B, W4B, W6B |
| watch | `route.params.id` im Formular, `filteredDevices` in der Liste | W5A, W6B |
| onMounted | `fetchDevices()` | W3A |
| fetch GET | `fetchDevices`, `loadDevice` | W3A, W5A |
| fetch POST | `saveDevice` (neu) | W4A |
| fetch PUT | `saveDevice` (bearbeiten) | W5A |
| fetch PATCH | `changeStatus` | W6A |
| fetch DELETE | `deleteDevice` | W5B |
| async/await, try/catch/finally, response.ok | alle fetch-Funktionen | ab W3A |
| Vue Router, RouterLink, RouterView | `router/index.js`, `App.vue` | W1B |
| Routenparameter, useRoute, useRouter | `/devices/:id/edit`, `route.params.id`, `router.push('/')` | W1B, W4A, W5A |
| Catch-all-Route (404) | `/:pathMatch(.*)*` | W7A |
| Formular-Validierung | `errors`, `isValid`, `submitted` | W4B |
| Lade- und Fehlerzustände | `isLoading`, `isSaving`, `errorMessage`, `actionError` | W3A, W4A, W5B |
