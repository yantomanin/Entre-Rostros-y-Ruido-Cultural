<template>
  <section id="comentarios" class="muro-seccion" aria-labelledby="titulo-comentarios">
    <h2 id="titulo-comentarios" class="titulo-muro">MURO DE VOCES</h2>


    <form class="formulario-net" @submit.prevent="enviar">
      <label for="comentario" class="sr-only">Tu mensaje</label>
      <textarea 
        id="comentario" 
        v-model="texto" 
        required 
        maxlength="200" 
        rows="2" 
        placeholder="Escribe una reflexión y pégala en el muro..."></textarea>
      
      <button type="submit" class="btn-fijar">Fijar en el muro</button>
    </form>

    <p role="status" aria-live="polite" class="estado">{{ estado }}</p>


    <div class="muro-caotico">
      <article 
        v-for="(c, index) in comentarios" 
        :key="c.id" 
        class="nota" 
        :style="estiloNota(index)"
      >
        <p class="mote">{{ c.mote }}</p>
        <p class="texto-nota">{{ c.texto }}</p>
      </article>
    </div>
  </section>
</template>

<script>
import { leerComentarios, guardarComentario } from '../services/storageService.js'
import { generarMote } from '../composables/useAleatorio.js'

export default {
  name: 'Comentarios',
  data() {
    return { texto: '', comentarios: [], estado: '' }
  },
  async mounted() {
    this.comentarios = await leerComentarios()
  },
  methods: {
    async enviar() {
      const limpio = this.texto.trim()
      if (!limpio) return

      const comentario = {
        id: Date.now().toString(),
        texto: limpio,
        mote: generarMote(),
        fecha: new Date().toISOString()
      }

      const exito = await guardarComentario(comentario)
      if (exito) {
        this.comentarios = await leerComentarios()
        this.texto = ''
        this.estado = '¡Pegado!'
        setTimeout(() => { this.estado = '' }, 2000)
      }
    },
    estiloNota(index) {
      const colores = ['#fff3b0', '#ffd6e0', '#c1f0d1', '#c9e4ff', '#e6d4ff', '#ffe0b3'];
      const rotaciones = ['-2deg', '1.5deg', '-1deg', '2deg', '1deg', '-1.5deg'];
      return {
        backgroundColor: colores[index % colores.length],
        transform: `rotate(${rotaciones[index % rotaciones.length]})`
      };
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');

.muro-seccion {
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.titulo-muro {
  text-align: center;
  font-size: 2rem;
  color: #fff;
  text-shadow: 2px 2px 0 #ff007f;
  margin-bottom: 2rem;
}


.formulario-net {
  max-width: 600px;
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  background: #111;
  padding: 1.5rem;
  border: 1px dashed #00ffff;
  border-radius: 8px;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.1);
}

textarea {
 width: 100%;
  background: transparent;
  border: none;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  padding: 0.5rem;
  resize: vertical;
  min-height: 80px;
}
textarea:focus { outline: none; }
textarea::placeholder {  
  font-family: 'Caveat', cursive;
  font-size: 1.6rem;
  color: rgba(255, 255, 255, 0.4);
 }

.btn-fijar {
  background: transparent;
  color: #ff007f;
  border: 2px solid #ff007f;
  padding: 0.6rem 2rem;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
  align-self: flex-end;
}
.btn-fijar:hover {
  background: #ff007f;
  color: #000;
  box-shadow: 0 0 10px #ff007f;
}

.estado { text-align: center; color: #00ffff; font-weight: bold; }


.muro-caotico {
  column-count: 3;
  column-gap: 1.5rem;
}


.nota {
  break-inside: avoid;
  padding: 1.2rem;
  margin-bottom: 1.5rem;
  box-shadow: 3px 3px 8px rgba(0,0,0,0.5);
  font-family: 'Caveat', cursive;
  color: #111;
  display: inline-block;
  width: 100%;
  transition: transform 0.2s ease;
}

.nota:hover {
  transform: scale(1.05) rotate(0deg) !important;
  z-index: 10;
  position: relative;
}

.mote {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  margin-bottom: 0.3rem;
  color: #555;
}

.texto-nota { 
  font-size: 1.4rem;
  line-height: 1.1; 
  margin: 0;
}


@media (max-width: 800px) {
  .muro-caotico { column-count: 2; }
}
@media (max-width: 500px) {
  .muro-caotico { column-count: 1; }
}
</style>