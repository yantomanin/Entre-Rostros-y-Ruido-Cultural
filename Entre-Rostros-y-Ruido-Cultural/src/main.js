import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import '@picocss/pico/css/pico.min.css'
import './styles/tokens.css'
import './styles/main.css'

createApp(App).use(router).mount('#app')

import { cargarFichas } from './composables/useFichas.js'

cargarFichas()