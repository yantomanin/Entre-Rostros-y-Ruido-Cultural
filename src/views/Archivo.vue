<template>
  <section id="personajes" class="escena-inicio" aria-labelledby="titulo-personajes">
    <h2 id="titulo-personajes" class="titulo-oculto">Explora los Rostros</h2>
    
    <div class="pared-collage">

      <div class="marco-foto rotacion-izq">
        <div class="cinta-celo"></div>
        <PersonajeCollage :key="'peru-' + recarga" id-personaje="peruano" />
        <p class="etiqueta-marco">Rostro 01 / Perú</p>
      </div>


      <div class="texto-suelto">
        <p>La identidad no es fija.</p>
      </div>


      <div class="marco-foto rotacion-der">
        <div class="cinta-celo"></div>
        <PersonajeCollage :key="'esp-' + recarga" id-personaje="espanol" />
        <p class="etiqueta-marco">Rostro 02 / España</p>
      </div>
    </div>

    <div class="zona-remezclar">
      <button type="button" @click="remezclar" class="btn-glitch">
        🎲 Remezclar la realidad
      </button>
    </div>
  </section>
</template>

<script>
import PersonajeCollage from '../components/PersonajeCollage.vue'

export default {
  name: 'Inicio',
  components: { PersonajeCollage },
  data() { return { recarga: 0 } },
  methods: {
    remezclar() { this.recarga++ }
  }
}
</script>

<style scoped>
.escena-inicio {
  padding: 2rem 0 4rem;
  position: relative;
}

.titulo-oculto {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
}

.pared-collage {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(2rem, 8vw, 8rem);
  flex-wrap: wrap;
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
}


.marco-foto {
  background: #fff;
  padding: 1rem 1rem 3rem 1rem;
  box-shadow: 5px 15px 25px rgba(0,0,0,0.3);
  position: relative;
  width: min(340px, 80vw);
  transition: transform 0.3s ease;
}

.marco-foto:hover {
  transform: scale(1.02) rotate(0deg) !important;
  z-index: 10;
}

.rotacion-izq { transform: rotate(-3deg); }
.rotacion-der { transform: rotate(2deg); }


.cinta-celo {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 100px;
  height: 30px;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(2px);
  border: 1px solid rgba(0,0,0,0.1);
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  z-index: 5;
}

.etiqueta-marco {
  position: absolute;
  bottom: 1rem;
  left: 0;
  right: 0;
  text-align: center;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: #333;
  margin: 0;
}


.texto-suelto {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%) rotate(-5deg);
  font-family: 'Caveat', cursive;
  font-size: 3rem;
  color: rgba(184, 59, 47, 0.2);
  pointer-events: none;
  z-index: -1;
  white-space: nowrap;
}


.zona-remezclar {
  text-align: center;
  margin-top: 4rem;
}

.btn-glitch {
  background: #000;
  color: #fff;
  border: none;
  padding: 1rem 2rem;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  position: relative;
  box-shadow: 4px 4px 0 var(--color-acento);
  transition: all 0.2s;
}

.btn-glitch:hover {
  box-shadow: 6px 6px 0 var(--color-acento);
  background: var(--color-acento);
}

.btn-glitch:active {
  transform: translate(2px, 2px);
  box-shadow: 0 0 0 var(--color-acento);
}
</style>