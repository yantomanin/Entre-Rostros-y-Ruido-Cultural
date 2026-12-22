import { reactive } from 'vue'

// Interruptor de pausa que comparte toda la web.
// Si el ordenador tiene activado "reducir movimiento", empieza ya pausado.
const prefiereReducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const pausa = reactive({ activa: prefiereReducir })
