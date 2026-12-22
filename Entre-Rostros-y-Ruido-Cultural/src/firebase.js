
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDhR6WNj8sFRRAK7piKXU6VnVNEtUmJlM8",
  authDomain: "entre-rostros-y-ruido-cultural.firebaseapp.com",
  projectId: "entre-rostros-y-ruido-cultural",
  storageBucket: "entre-rostros-y-ruido-cultural.firebasestorage.app",
  messagingSenderId: "785001650223",
  appId: "1:785001650223:web:00e389ebdf11e4a8680eda",
  measurementId: "G-MWDKVBF91Y"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

import { doc, setDoc } from 'firebase/firestore'
import datos from '../data/datos-culturales.json'

export async function subirFichasIniciales() {
  for (const [id, valor] of Object.entries(datos)) {
    if (!id.endsWith('-detalle')) continue
    await setDoc(doc(db, 'fichas', id), valor)
  }
  console.log('Fichas subidas a Firestore')
}
import { collection, getDocs } from 'firebase/firestore'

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