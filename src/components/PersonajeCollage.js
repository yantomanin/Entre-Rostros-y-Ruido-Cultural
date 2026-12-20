import personajes from '../data/personajes.json'
import ropa from '../data/ropa.json'
import datos from '../data/datos-culturales.json'
import { elegirAleatorio } from '../composables/useAleatorio.js'
import { animate, stagger } from 'animejs'

export default {
  name: 'PersonajeCollage',

  props: {
    idPersonaje: {
      type: String,
      required: true
    }
  },

  data() {
    return {
      personaje: personajes[this.idPersonaje],
      capas: [],
      zonaActiva: null,
      datoBreve: '',
      detalle: null
    }
  },

  computed: {
    zonas() {
      return this.personaje.zonas
    }
  },

  mounted() {
    this.generarCapas()
    this.$nextTick(() => this.animarCapas())
  },

  methods: {
    generarCapas() {
      this.capas = ropa.filter(
        (item) => item.personaje === this.idPersonaje
      )
    },

    animarCapas() {
      const prefiereReducir = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      if (prefiereReducir) return

      const capas = this.$el.querySelectorAll('.capa:not(.capa-base)')
      if (!capas.length) return

      animate(capas, {
        translateY: [-5, 5],
        rotate: [-1.5, 1.5],
        duration: 3000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
        delay: stagger(300)
      })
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
        height: capa.h + '%'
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

