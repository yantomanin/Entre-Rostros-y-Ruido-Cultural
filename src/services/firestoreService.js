import { db } from '../firebase.js'
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit
} from 'firebase/firestore'

const COLECCION = 'mezclas'

export async function guardarMezcla(datos) {
  try {
    await addDoc(collection(db, COLECCION), {
      ...datos,
      fecha: new Date().toISOString()
    })
  } catch (error) {
    console.warn('No se pudo guardar en Firestore:', error)
  }
}

export async function leerMezclas() {
  try {
    const q = query(
      collection(db, COLECCION),
      orderBy('fecha', 'desc'),
      limit(20)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.warn('No se pudo leer Firestore:', error)
    return []
  }
}