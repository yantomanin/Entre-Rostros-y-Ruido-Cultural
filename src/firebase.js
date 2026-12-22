import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js'
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js'

const firebaseConfig = {
  apiKey: "AIzaSyDhR6WNj8sFRRAK7piKXU6VnVNEtUmJlM8",
  authDomain: "entre-rostros-y-ruido-cultural.firebaseapp.com",
  projectId: "entre-rostros-y-ruido-cultural",
  storageBucket: "entre-rostros-y-ruido-cultural.firebasestorage.app",
  messagingSenderId: "785001650223",
  appId: "1:785001650223:web:00e389ebdf11e4a8680eda"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
