<template>
  <section class="escena-rostros" aria-labelledby="titulo-principal">
    
    <p class="instruccion-flotante" aria-hidden="true">
      Pasa el cursor sobre los cuerpos...
    </p>

    <div class="contenedor-personajes">
      <div class="personaje-wrapper">
        <PersonajeCollage :key="'peru-' + recarga" id-personaje="peruano" />
        <h2 class="nombre-personaje">PERÚ</h2>
      </div>
      
      <div class="personaje-wrapper">
        <PersonajeCollage :key="'esp-' + recarga" id-personaje="espanol" />
        <h2 class="nombre-personaje">ESPAÑA</h2>
      </div>
    </div>

    <div class="zona-remezclar">
      <button type="button" @click="remezclar" class="btn-glitch">
        🎲 Remezclar
      </button>
    </div>
  </section>
</template>

<script>
import PersonajeCollage from '../components/PersonajeCollage.vue'

export default {
  name: 'Inicio',
  components: { PersonajeCollage },
  data() { return { recarga: 0 } },
  methods: {
    remezclar() { this.recarga++ }
  }
}
</script>

<style scoped>
.escena-rostros {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.instruccion-flotante {
  font-family: 'Caveat', cursive;
  font-size: 2rem;
  color: #00ffff;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  margin-bottom: 2rem;
  animation: flotar 2s infinite alternate ease-in-out;
  text-align: center;
}

@keyframes flotar {
  0% { transform: translateY(0); opacity: 0.6; }
  100% { transform: translateY(-10px); opacity: 1; }
}

.contenedor-personajes {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: clamp(2rem, 15vw, 10rem);
  width: 100%;
  max-width: 1000px;
}

.personaje-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nombre-personaje {
   font-size: 1.2rem;
  letter-spacing: 4px;
  color: #fff;
  border-bottom: 2px solid #ff007f;
  padding-bottom: 0.5rem;
  margin-top: 1rem;
  text-shadow: 0 0 5px #ff007f;
}

.zona-remezclar {
  margin-top: 3rem;
}

.btn-glitch {
  background: #ff007f;
  color: #000;
  border: none;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 4px 4px 0 #fff;
  transition: all 0.1s;
}

.btn-glitch:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 #fff;
}


@media (max-width: 768px) {
  .contenedor-personajes {
    flex-direction: column;
    gap: 2rem;
  }
}
</style>