<template>
  <section class="expediente" aria-labelledby="titulo-modo-texto">
    <header class="cabecera-expediente">
      <h2 id="titulo-modo-texto">EXPEDIENTE CULTURAL: ACCESO TEXTUAL</h2>
      <p class="sello">CONFIDENCIAL</p>
    </header>

    <p class="instruccion">
      Este es el archivo lineal de la obra. Todo lo que está oculto en el collage
      se expone aquí para su lectura y acceso sin barreras.
    </p>

    <div class="documentos">
      <article v-for="(item, clave) in detalles" :key="clave" class="documento-oficial">
        <h3>{{ item.titulo }}</h3>
        <p>{{ item.texto }}</p>
        <div class="firma" aria-hidden="true">__________________________</div>
      </article>
    </div>
  </section>
</template>

<script>
import datos from '../data/datos-culturales.json'
export default {
  name: 'ModoTexto',
  computed: {
    detalles() {
      const resultado = {}
      for (const clave in datos) {
        if (clave.endsWith('-detalle')) {
          resultado[clave] = datos[clave]
        }
      }
      return resultado
    }
  }
}
</script>

<style scoped>
.expediente {
  max-width: 800px;
  margin: 6rem auto;
  padding: 3rem;
  background: #000;
  border: 1px solid #333;
  color: #00ff00;
  font-family: monospace;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
}

h2 { text-transform: uppercase; border-bottom: 1px solid #00ff00; padding-bottom: 1rem; }
.documento-oficial { margin-bottom: 2rem; border-left: 3px solid #00ff00; padding-left: 1rem; }
h3 { color: #ff007f; }

/* Colores para que se lea bien encima de Pico CSS */
h2 { color: #00ff00; }
.sello, .instruccion { color: #00ff00; }
.documento-oficial { background: transparent; box-shadow: none; padding: 0 0 0 1rem; }
.documento-oficial p, .firma { color: #00ff00; }
</style>