# Geräteverwaltung – SWP Vue-Projekt

Vue-3-App zur Verwaltung von Schulgeräten mit Master-Detail-Ansicht und CRUD über eine REST-API (json-server).

## Starten

Voraussetzung: Node.js ^22.18 oder ≥ 24.12

```bash
npm install
npm run server   # Terminal 1: REST-API auf http://localhost:3000/devices
npm run dev      # Terminal 2: App auf http://localhost:5173
```

## Funktionen

- Geräteliste mit Suche, Statusfilter und Statistik
- Detailansicht des gewählten Geräts
- Gerät anlegen und bearbeiten (Formular mit Validierung)
- Status direkt ändern (PATCH) und Gerät löschen

## Technik

Vue 3 (Composition API, `<script setup>`), Vite, Vue Router, json-server.
Dokumentation des Entwicklungsverlaufs: `DOKU.md`
