import { reactive } from 'vue'
import { leerFichas } from '../services/firestoreService.js'
import datosLocales from '../data/datos-culturales.json'

export const fichas = reactive({
  data: { ...datosLocales },
  cargadas: false
})

export async function cargarFichas() {
  try {
    const remotas = await leerFichas()
    fichas.data = { ...datosLocales, ...remotas }
    fichas.cargadas = true
  } catch (error) {
    console.warn('Se usan las fichas locales:', error)
  }
}
