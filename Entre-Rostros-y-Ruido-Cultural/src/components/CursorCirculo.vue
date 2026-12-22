<template>
  <!-- Círculo que sigue al ratón. aria-hidden: es solo decoración, el lector de pantalla lo ignora -->
  <div
    class="cursor-circulo"
    :class="{ visible: visible, grande: palabra !== null, aro: sobrePrenda }"
    :style="{ left: x + 'px', top: y + 'px' }"
    aria-hidden="true"
  >
    <span v-if="palabra">{{ palabra }}</span>
  </div>
</template>

<script>
export default {
  name: 'CursorCirculo',

  data() {
    return {
      x: 0,            // dónde está el ratón (horizontal)
      y: 0,            // dónde está el ratón (vertical)
      visible: false,  // no se ve hasta que mueves el ratón
      palabra: null,   // null = círculo pequeño; con texto = círculo grande
      sobrePrenda: false // true = el ratón está encima de una prenda
    }
  },

  mounted() {
    // Escuchamos el ratón en toda la página
    window.addEventListener('mousemove', this.mover)
    document.addEventListener('mouseover', this.mirarDebajo)
    document.documentElement.addEventListener('mouseleave', this.esconder)
  },

  beforeUnmount() {
    // Dejamos de escuchar si el componente desaparece
    window.removeEventListener('mousemove', this.mover)
    document.removeEventListener('mouseover', this.mirarDebajo)
    document.documentElement.removeEventListener('mouseleave', this.esconder)
  },

  methods: {
    // Cada vez que se mueve el ratón, guardamos su posición
    mover(evento) {
      this.x = evento.clientX
      this.y = evento.clientY
      this.visible = true
    },

    // Miramos qué hay debajo del ratón para decidir el tamaño y la palabra
    mirarDebajo(evento) {
      const cosa = evento.target
      this.sobrePrenda = cosa.closest('.zona') !== null // ¿hay una prenda debajo?
      if (this.sobrePrenda) this.palabra = null                     // prenda: aro, sin palabra
      else if (cosa.closest('.btn-glitch')) this.palabra = 'MEZCLAR' // botón Remezclar
      else if (cosa.closest('a, button')) this.palabra = ''         // otro enlace o botón: grande sin palabra
      else this.palabra = null                                      // nada especial: pequeño
    },

    // Si el ratón sale de la ventana, escondemos el círculo
    esconder() {
      this.visible = false
    }
  }
}
</script>

<style scoped>
.cursor-circulo {
  position: fixed;          /* se coloca respecto a la ventana */
  width: 30px;
  height: 30px;
  border-radius: 50%;       /* cuadrado con esquinas al 50% = círculo */
  background: rgba(0, 255, 255, 0.35);  /* cian medio transparente */
  transform: translate(-50%, -50%);     /* el centro del círculo va justo en la punta del ratón */
  pointer-events: none;     /* los clics lo atraviesan */
  z-index: 9999;            /* siempre por encima de todo */
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  /* El retraso al seguir al ratón (left, top) y el rebote al crecer (width, height) */
  transition:
    left 0.15s ease-out,
    top 0.15s ease-out,
    width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
    height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
    background-color 0.3s,
    opacity 0.3s;
}

.visible {
  opacity: 1;
}

/* Encima de algo que se puede tocar: 3 veces más grande y rosa */
.grande {
  width: 90px;
  height: 90px;
  background: rgba(255, 0, 127, 0.6);
}

/* Encima de una prenda: aro rosa hueco, para no tapar el brillo de la prenda */
.aro {
  width: 50px;
  height: 50px;
  background: transparent;
  border: 2px solid #ff007f;
}

.cursor-circulo span {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #000;
}

/* En el móvil o con pantalla táctil no hay ratón: lo quitamos */
@media (max-width: 768px), (hover: none) {
  .cursor-circulo {
    display: none;
  }
}
</style>
