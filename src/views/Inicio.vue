<template>
  <section class="escena-rostros" :class="{ pausado: pausa.activa }" aria-labelledby="titulo-principal">
    
    <p class="instruccion-flotante" aria-hidden="true">
      Pasa el cursor sobre los cuerpos...
    </p>

    <!-- Solo para lectores de pantalla: dice qué mezcla se ve -->
    <p class="solo-lector" aria-live="polite">{{ anuncio }}</p>

    <div class="contenedor-personajes">
      <div class="personaje-wrapper">
        <PersonajeCollage id-personaje="peruano" :torso-cambiado="cambiarTorso" :gorro-cambiado="cambiarGorro" />
        <h2 class="nombre-personaje">PERÚ</h2>
      </div>
      
      <div class="personaje-wrapper">
        <PersonajeCollage id-personaje="espanol" :torso-cambiado="cambiarTorso" :gorro-cambiado="cambiarGorro" />
        <h2 class="nombre-personaje">ESPAÑA</h2>
      </div>
    </div>

    <div class="zona-remezclar">
      <button type="button" @click="remezclar" class="btn-glitch">
        🎲 Remezclar
      </button>
      <button type="button" @click="pausa.activa = !pausa.activa" class="btn-glitch btn-pausa" :aria-pressed="pausa.activa">
        {{ pausa.activa ? '▶ Reanudar animaciones' : '⏸ Pausar animaciones' }}
      </button>
    </div>
  </section>
</template>

<script>
import PersonajeCollage from '../components/PersonajeCollage.vue'
import { elegirAleatorio } from '../composables/useAleatorio.js'
import { pausa } from '../composables/usePausa.js'
import { animate } from 'animejs'

// Las 4 combinaciones posibles: qué se intercambian los dos personajes
const COMBINACIONES = [
  { torso: false, gorro: false }, // normal
  { torso: true, gorro: false },  // solo torsos
  { torso: false, gorro: true },  // solo gorros
  { torso: true, gorro: true }    // torsos y gorros
]

export default {
  name: 'Inicio',
  components: { PersonajeCollage },
  data() {
    return {
      cambiarTorso: false,
      cambiarGorro: false,
      glitcheando: false,
      anuncio: '',
      pausa
    }
  },
  methods: {
    // Cada clic elige al azar una combinación distinta de la que se ve
    remezclar() {
      if (this.glitcheando) return // si el glitch no ha terminado, no hace nada

      const otras = COMBINACIONES.filter(
        (c) => c.torso !== this.cambiarTorso || c.gorro !== this.cambiarGorro
      )
      const elegida = elegirAleatorio(otras)

      // Con las animaciones en pausa: cambia la foto sin efecto
      if (this.pausa.activa) {
        this.ponerRopa(elegida)
        return
      }

      // Glitch: los personajes tiemblan y se cortan en rosa y cian (0,6 s)
      this.glitcheando = true
      const collages = this.$el.querySelectorAll('.collage')
      collages.forEach((c) => c.classList.add('glitch'))
      animate(collages, {
        translateX: [{ to: -14 }, { to: 16 }, { to: -10 }, { to: 8 }, { to: -4 }, { to: 0 }],
        skewX: [{ to: 12 }, { to: -10 }, { to: 6 }, { to: 0 }],
        duration: 600,
        ease: 'linear'
      })
      // a mitad del glitch cambia la foto
      setTimeout(() => this.ponerRopa(elegida), 300)
      // al terminar, todo vuelve a la normalidad
      setTimeout(() => {
        collages.forEach((c) => c.classList.remove('glitch'))
        this.glitcheando = false
      }, 600)
    },

    // Cambia la ropa y escribe la frase para el lector de pantalla
    ponerRopa(combinacion) {
      this.cambiarTorso = combinacion.torso
      this.cambiarGorro = combinacion.gorro
      if (combinacion.torso && combinacion.gorro) this.anuncio = 'Mezcla: los personajes han intercambiado torsos y gorros.'
      else if (combinacion.torso) this.anuncio = 'Mezcla: los personajes han intercambiado los torsos.'
      else if (combinacion.gorro) this.anuncio = 'Mezcla: los personajes han intercambiado los gorros.'
      else this.anuncio = 'Cada personaje vuelve a llevar su propia ropa.'
    }
  }
}
</script>

<style scoped>
.escena-rostros {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.instruccion-flotante {
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  color: #00ffff;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  margin-bottom: 2rem;
  animation: flotar 2s infinite alternate ease-in-out;
  text-align: center;
}

@keyframes flotar {
  0% { transform: translateY(0); opacity: 0.6; }
  100% { transform: translateY(-10px); opacity: 1; }
}

.contenedor-personajes {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: clamp(2rem, 15vw, 10rem);
  width: 100%;
  max-width: 1000px;
}

.personaje-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nombre-personaje {
   font-size: 1.2rem;
  letter-spacing: 4px;
  color: #fff;
  border-bottom: 2px solid #ff007f;
  padding-bottom: 0.5rem;
  margin-top: 1rem;
  text-shadow: 0 0 5px #ff007f;
}

.zona-remezclar {
  margin-top: 3rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
}

.btn-pausa {
  background: #00ffff;
}

/* Con la pausa puesta, el texto de arriba deja de flotar */
.pausado .instruccion-flotante {
  animation: none;
}

/* Texto invisible en pantalla, pero que leen los lectores de pantalla */
.solo-lector {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.btn-glitch {
  background: #ff007f;
  color: #000;
  border: none;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 4px 4px 0 #fff;
  transition: all 0.1s;
}

.btn-glitch:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 #fff;
}


@media (max-width: 768px) {
  .contenedor-personajes {
    flex-direction: column;
    gap: 2rem;
  }
}
</style>