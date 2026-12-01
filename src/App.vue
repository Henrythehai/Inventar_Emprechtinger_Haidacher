<template>
  <header class="app-header">
    <h1>Geräteverwaltung</h1>
    <nav>
      <RouterLink to="/">Geräte</RouterLink>
      <RouterLink to="/devices/new" class="nav-new">Neues Gerät</RouterLink>
    </nav>
  </header>

  <main>
    <!-- hier wird die Seite von der aktuellen Route angezeigt -->
    <RouterView />
  </main>
</template>

<style>
/* ohne scoped: gilt für die ganze App */

/* Farben und Abstände an einer Stelle, überall mit var(--name) verwendet */
:root {
  --bg: #eef2f5;
  --surface: #ffffff;
  --text: #17242b;
  --muted: #5e6e77;
  --line: #d9e1e6;
  --accent: #0e5e6f;
  --accent-light: #e3eef0;
  --hover: #f3f6f8;
  --ok: #1f7a4d;
  --ok-bg: #e2f3ea;
  --bad: #c2372b;
  --bad-bg: #fbe7e5;
  --off: #6b7780;
  --off-bg: #eceff1;
  --radius: 12px;
  --radius-small: 8px;
}

body {
  margin: 0;
  font-family: 'Figtree', system-ui, sans-serif;
  background-color: var(--bg);
  color: var(--text);
}

h1,
h2 {
  letter-spacing: -0.01em;
}

/* Kopfzeile */
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 32px;
  background-color: var(--surface);
  border-bottom: 1px solid var(--line);
}

.app-header h1 {
  margin: 0;
  font-size: 20px;
}

.app-header nav {
  display: flex;
  gap: 6px;
}

.app-header nav a {
  padding: 8px 14px;
  border-radius: var(--radius-small);
  color: var(--muted);
  text-decoration: none;
}

/* diese Klasse bekommt der RouterLink automatisch, wenn man auf seiner Seite ist */
.app-header nav a.router-link-exact-active {
  background-color: var(--accent-light);
  color: var(--text);
  font-weight: 600;
}

.app-header nav a.nav-new {
  background-color: var(--accent);
  color: white;
  font-weight: 600;
}

main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 32px;
}

/* weiße Fläche (Liste, Details, Formular) */
.panel {
  background-color: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

/* Eingabefelder */
input,
select {
  font: inherit;
  font-size: 15px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius-small);
  background-color: white;
  color: var(--text);
}

input:focus,
select:focus {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}

/* Buttons (auch für RouterLinks, die wie Buttons aussehen sollen) */
.btn {
  display: inline-block;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 18px;
  border: 1px solid transparent;
  border-radius: var(--radius-small);
  cursor: pointer;
  text-decoration: none;
}

.btn-primary {
  background-color: var(--accent);
  color: white;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: default;
}

.btn-secondary {
  background-color: white;
  color: var(--text);
  border-color: var(--line);
}

.btn-danger {
  background-color: white;
  color: var(--bad);
  border-color: #ebb8b2;
}

/* Texte für Laden, leer und Fehler */
.status,
.empty {
  color: var(--muted);
}

.error {
  color: var(--bad);
}

/* Handy: Abstände kleiner */
@media (max-width: 760px) {
  .app-header {
    padding: 0 16px;
  }

  .app-header h1 {
    font-size: 17px;
  }

  .app-header nav a {
    padding: 8px 10px;
    white-space: nowrap;
  }

  main {
    padding: 16px;
  }
}
</style>
