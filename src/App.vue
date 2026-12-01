<template>
  <header class="app-header">
    <h1>Geräteverwaltung</h1>
    <nav>
      <RouterLink to="/">Geräte</RouterLink>
      <RouterLink to="/devices/new">Neues Gerät</RouterLink>
    </nav>
  </header>

  <main>
    <!-- hier wird die Seite von der aktuellen Route angezeigt -->
    <RouterView />
  </main>
</template>

<style>
/* ohne scoped: gilt für die ganze App */
body {
  margin: 0;
  font-family: sans-serif;
  color: #222;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid #e0e0e0;
}

.app-header nav a {
  margin-left: 16px;
}

/* diese Klasse bekommt der RouterLink automatisch, wenn man auf seiner Seite ist */
.app-header nav a.router-link-exact-active {
  font-weight: bold;
}

main {
  padding: 24px;
}
</style>