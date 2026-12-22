import { createRouter, createWebHashHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'
import SobreLaObra from './views/SobreLaObra.vue'

const routes = [
  { path: '/', name: 'Inicio', component: Inicio },
  { path: '/sobre-la-obra', name: 'SobreLaObra', component: SobreLaObra }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
