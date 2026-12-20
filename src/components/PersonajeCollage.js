import personajes from '../data/personajes.json'
import ropa from '../data/ropa.json'
import datos from '../data/datos-culturales.json'
import { elegirAleatorio } from '../composables/useAleatorio.js'
import { animate, stagger } from 'animejs'
import { pausa } from '../composables/usePausa.js'

export default {
  name: 'PersonajeCollage',

  props: {
    idPersonaje: {
      type: String,
      required: true
    },
    // Las dos las manda Inicio.vue al pulsar Remezclar
    torsoCambiado: {
      type: Boolean,
      default: false
    },
    gorroCambiado: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      personaje: personajes[this.idPersonaje],
      pausa,
      animaciones: [],
      zonaActiva: null,
      datoBreve: '',
      detalle: null
    }
  },

  computed: {
    // Qué foto se ve según la mezcla
    fotoActual() {
      const fotos = this.personaje.fotos
      if (this.torsoCambiado && this.gorroCambiado) return fotos.ambos
      if (this.torsoCambiado) return fotos.torso
      if (this.gorroCambiado) return fotos.gorro
      return this.personaje.base
    },

    // Zonas del cuerpo: las partes cambiadas vienen del otro personaje
    zonas() {
      return this.juntarPartes(this.personaje.zonas, personajes[this.personaje.otro].zonas)
    },

    // Prendas que brillan: las partes cambiadas vienen del otro personaje
    capas() {
      const mias = ropa.filter((item) => item.personaje === this.idPersonaje)
      const delOtro = ropa.filter((item) => item.personaje === this.personaje.otro)
      return this.juntarPartes(mias, delOtro)
    }
  },

  watch: {
    // Botón de pausa: para o reanuda las animaciones de anime.js
    'pausa.activa'(activa) {
      this.animaciones.forEach((a) => (activa ? a.pause() : a.play()))
    },
    // Al cambiar la mezcla salen prendas nuevas: también tienen que moverse
    torsoCambiado() {
      this.$nextTick(() => this.animarCapas())
    },
    gorroCambiado() {
      this.$nextTick(() => this.animarCapas())
    }
  },

  mounted() {
    this.$nextTick(() => this.animarCapas())
  },

  methods: {
    // Para cada parte (cabeza y torso): la mía, o la del otro si esa parte está cambiada
    juntarPartes(mias, delOtro) {
      const cambiada = { cabeza: this.gorroCambiado, torso: this.torsoCambiado }
      let resultado = []
      for (const parte of ['cabeza', 'torso']) {
        if (cambiada[parte]) {
          const movidas = delOtro
            .filter((cosa) => cosa.parte === parte)
            .map((cosa) => this.moverA(cosa, this.personaje.mover[parte]))
          resultado = resultado.concat(movidas)
        } else {
          resultado = resultado.concat(mias.filter((cosa) => cosa.parte === parte))
        }
      }
      return resultado
    },

    // Mueve (y si hace falta agranda y gira) una cosa del otro para que encaje en mi foto
    moverA(cosa, mover) {
      const escala = mover.escala || 1
      const w = cosa.w * escala
      const h = cosa.h * escala
      const centroX = cosa.x + cosa.w / 2 + mover.x
      const centroY = cosa.y + cosa.h / 2 + mover.y
      return { ...cosa, x: centroX - w / 2, y: centroY - h / 2, w, h, rotar: mover.rotar || 0 }
    },

    animarCapas() {
      const prefiereReducir = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      if (prefiereReducir) return

      const capas = this.$el.querySelectorAll('.capa:not(.capa-base)')
      if (!capas.length) return

      const animacion = animate(capas, {
        translateY: [-5, 5],
        rotate: [-1.5, 1.5],
        duration: 3000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
        delay: stagger(300)
      })
      if (this.pausa.activa) animacion.pause()
      this.animaciones.push(animacion)
    },

    zonaStyle(z) {
      return {
        left: z.x + '%',
        top: z.y + '%',
        width: z.w + '%',
        height: z.h + '%'
      }
    },

    datoBreveDe(z) {
      return datos[z.datoBreveId]?.texto || ''
    },

    mostrarDatoBreve(z) {
      this.zonaActiva = z.id
      this.datoBreve = this.datoBreveDe(z)
    },

    ocultarDatoBreve() {
      this.datoBreve = ''
      this.zonaActiva = null
    },

    abrirDetalle(z) {
      this.detalle = datos[z.detalleId] || null
      if (!this.detalle) return

      this.$nextTick(() => {
        this.$refs.dialogo?.showModal()
      })
    },

    cerrarDetalle() {
      this.$refs.dialogo?.close()
      this.detalle = null
    },

    clickFuera(event) {
      if (event.target === this.$refs.dialogo) {
        this.cerrarDetalle()
      }
    },

    capaStyle(capa) {
      return {
        left: capa.x + '%',
        top: capa.y + '%',
        width: capa.w + '%',
        height: capa.h + '%',
        rotate: (capa.rotar || 0) + 'deg'
      }
    },

    resolverSrc(ruta) {
      if (!ruta) return ''
      if (ruta.startsWith('http')) return ruta
      const base = import.meta.env.BASE_URL.endsWith('/')
        ? import.meta.env.BASE_URL
        : import.meta.env.BASE_URL + '/'
      return base + ruta.replace(/^\//, '')
    }
  }
}

