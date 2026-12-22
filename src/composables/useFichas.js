import { reactive } from 'vue'
import { leerFichas, subirFichasIniciales } from '../services/firestoreService.js'
import datosLocales from '../data/datos-culturales.json'

export const fichas = reactive({
  data: { ...datosLocales },
  cargadas: false
})

export async function cargarFichas() {
  try {
    let remotas = await leerFichas()

    if (Object.keys(remotas).length === 0) {
      console.log('Colección "fichas" vacía. Subiendo datos iniciales...')
      await subirFichasIniciales()
      remotas = await leerFichas()
    }

    fichas.data = { ...datosLocales, ...remotas }
    fichas.cargadas = true
  } catch (error) {
    console.warn('Se usan las fichas locales:', error)
  }
}
