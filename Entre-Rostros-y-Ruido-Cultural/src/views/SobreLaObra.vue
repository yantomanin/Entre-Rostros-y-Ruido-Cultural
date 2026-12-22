<template>
  <section class="sobre" aria-labelledby="titulo-sobre">
    <router-link to="/" class="volver">← Volver a la obra</router-link>

    <h2 id="titulo-sobre" tabindex="-1">Sobre la obra</h2>
    <p>
      <strong>Entre Rostros y Ruido Cultural</strong> es una pieza de net.art sobre la identidad
      cultural entre Perú y España. Dos personas, una peruana y una española, aparecen en blanco
      y negro. Su ropa guarda datos culturales y se puede mezclar:
      la identidad no es fija, se mezcla y se comparte.
    </p>

    <h3>Cómo se explora</h3>
    <ul>
      <li>Pasa el ratón (o el tabulador del teclado) por la ropa: la prenda brilla y aparece su ficha.</li>
      <li>Pulsa <strong>🎲 Remezclar</strong>: los personajes intercambian al azar torsos y gorros.</li>
      <li>Pulsa <strong>⏸ Pausar animaciones</strong> (abajo a la derecha) si prefieres que nada se mueva.</li>
    </ul>

    <!-- Todas las fichas de la obra en formato texto -->
    <ModoTexto />

    <p class="creditos">Joaquín Torres y Lionel Collazos · Diseño Web · UdL · 2026</p>
  </section>
</template>

<script>
import ModoTexto from '../components/ModoTexto.vue'
export default {
  name: 'SobreLaObra',
  components: { ModoTexto },
  mounted() {
    // Al llegar a esta página, el foco va al título: así el teclado y el lector de pantalla empiezan aquí
    document.getElementById('titulo-sobre').focus()
  }
}
</script>

<style scoped>
.sobre { max-width: 800px; margin: 0 auto; padding: 1rem 1rem 4rem; }
.volver { display: inline-block; margin-bottom: 1.5rem; color: #00ffff; font-weight: bold; }
.sobre h2 { color: #fff; border-bottom: 3px solid #ff007f; }
.sobre h2:focus { outline: none; }
.sobre h3 { color: #ff007f; margin-top: 2rem; }
.sobre p, .sobre li { color: #fff; }
.creditos { margin-top: 3rem; font-size: 0.85rem; opacity: 0.8; }
</style>
