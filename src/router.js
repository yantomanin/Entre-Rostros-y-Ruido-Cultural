import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'

const routes = [
  { path: '/', name: 'Inicio', component: Inicio }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
