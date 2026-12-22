import { db } from '../firebase.js'
import {
  collection,
  getDocs,
  addDoc,
  query,
  orderBy,
  limit
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js'

export async function leerFichas() {
  try {
    const snapshot = await getDocs(collection(db, 'fichas'))
    const resultado = {}
    snapshot.forEach((doc) => {
      resultado[doc.id] = doc.data()
    })
    return resultado
  } catch (error) {
    console.warn('No se pudieron leer las fichas:', error)
    return {}
  }
}

export async function guardarMezcla(datos) {
  try {
    await addDoc(collection(db, 'mezclas'), {
      ...datos,
      fecha: new Date().toISOString()
    })
  } catch (error) {
    console.warn('No se pudo guardar la mezcla:', error)
  }
}

export async function leerMezclas() {
  try {
    const q = query(
      collection(db, 'mezclas'),
      orderBy('fecha', 'desc'),
      limit(20)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.warn('No se pudieron leer las mezclas:', error)
    return []
  }
}


import { db } from '../firebase.js'
import {
  collection,
  getDocs,
  addDoc,
  query,
  orderBy,
  limit,
  doc,
  setDoc
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js'
import datosCulturales from '../data/datos-culturales.json'

// ... tus funciones leerFichas, guardarMezcla, leerMezclas ...

export async function subirFichasIniciales() {
  const entradas = Object.entries(datosCulturales).filter(([id]) =>
    id.endsWith('-detalle')
  )

  for (const [id, valor] of entradas) {
    // setDoc con ID fijo = idempotente (si ya existe, lo sobrescribe sin duplicar)
    await setDoc(doc(db, 'fichas', id), valor)
  }

  console.log(`Subidas ${entradas.length} fichas a Firestore`)
  return entradas.length
}
