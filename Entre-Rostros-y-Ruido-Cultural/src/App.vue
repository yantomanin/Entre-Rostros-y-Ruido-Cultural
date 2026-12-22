<template>
  <div class="net-art-wrapper" :class="{ 'sin-animaciones': pausa.activa }">
    <!-- @click.prevent: el router usa la # para las páginas, así que saltamos con JavaScript -->
    <a class="skip-link" href="#contenido" @click.prevent="saltarAlContenido">Saltar al contenido</a>

    <header class="cabecera-central">
      <h1 class="titulo-principal">ENTRE ROSTROS <br> Y RUIDO CULTURAL</h1>
    </header>

    <main id="contenido" tabindex="-1">
      <router-view></router-view>
    </main>

    <!-- Abajo a la derecha: enlace a la otra página y botón de pausa -->
    <nav class="controles" aria-label="Controles de la obra">
      <router-link v-if="$route.path === '/'" to="/sobre-la-obra" class="control">ⓘ Sobre la obra</router-link>
      <router-link v-else to="/" class="control">← Volver a la obra</router-link>
      <button type="button" class="control" :aria-pressed="pausa.activa" @click="pausa.activa = !pausa.activa">
        {{ pausa.activa ? '▶ Reanudar animaciones' : '⏸ Pausar animaciones' }}
      </button>
    </nav>

    <!-- Círculo que sigue al ratón (estilo Pixy) -->
    <CursorCirculo />
  </div>
</template>

<script>
import { pausa } from './composables/usePausa.js'
import CursorCirculo from './components/CursorCirculo.vue'

export default {
  name: 'App',
  components: { CursorCirculo },
  data() {
    return { pausa }
  },
  methods: {
    // Lleva el foco del teclado al contenido principal (los personajes)
    saltarAlContenido() {
      document.getElementById('contenido').focus()
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap');

body {
  background-color: #0a0a0a;
  background-image: repeating-linear-gradient(45deg, #111 0, #111 2px, transparent 2px, transparent 8px);
  color: #fff;
  margin: 0;
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
}

.cabecera-central {
  text-align: center;
  padding: 2rem 1rem 1rem;
  position: relative;
  z-index: 10;
}

.titulo-principal {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.1;
  text-transform: uppercase;
  color: #fff;
  text-shadow: 3px 3px 0 #ff007f, -2px -2px 0 #00ffff;
  margin: 0 0 2rem 0;
}

/* Controles fijos abajo a la derecha (!important porque Pico CSS deforma los botones) */
.controles { position: fixed; right: 1rem; bottom: 1rem; z-index: 20; display: flex; gap: 0.6rem; }
.controles .control {
  display: inline-flex !important; align-items: center; height: auto !important;
  background: #000 !important; color: #00ffff !important; border: 1px solid #00ffff !important;
  border-radius: 0 !important; box-shadow: none !important; padding: 0.4rem 0.8rem !important;
  font-size: 0.75rem !important; line-height: 1.2 !important; font-weight: bold;
  text-decoration: none; cursor: pointer; margin: 0 !important; width: auto !important;
}
.controles .control:hover { background: #00ffff !important; color: #000 !important; }

/* Con la pausa puesta se paran también las animaciones de CSS */
.sin-animaciones *, .sin-animaciones *::before, .sin-animaciones *::after {
  animation-play-state: paused !important; transition: none !important;
}

/* Recuadro de foco bien visible al navegar con Tab: cian sobre fondo oscuro */
:focus-visible {
  outline: 3px solid #00ffff !important;
  outline-offset: 3px;
}

.skip-link { position: absolute; left: -999px; }
.skip-link:focus { left: 1rem; top: 1rem; background: #fff; color: #000; z-index: 999; padding: 1rem; }
</style>