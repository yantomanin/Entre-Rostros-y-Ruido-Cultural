<template>
  <div class="net-art-wrapper">
    <a class="skip-link" href="#contenido">Saltar al contenido</a>

    <header class="cabecera-central">
      <h1 class="titulo-principal">ENTRE ROSTROS <br> Y RUIDO CULTURAL</h1>
      
      <nav aria-label="Navegación principal" class="nav-central">
        <router-link to="/" class="nav-btn">Rostros</router-link>
        <router-link to="/comentarios" class="nav-btn">Muro de Voces</router-link>
        <!-- Ocultamos Archivo Oculto temporalmente para que no moleste -->
      </nav>
    </header>

    <main id="contenido">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default { name: 'App' }
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap');

body {
  background-color: #0a0a0a;
  background-image: repeating-linear-gradient(45deg, #111 0, #111 2px, transparent 2px, transparent 8px);
  color: #fff;
  margin: 0;
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
}

.cabecera-central {
  text-align: center;
  padding: 2rem 1rem 1rem;
  position: relative;
  z-index: 10;
}

.titulo-principal {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.1;
  text-transform: uppercase;
  color: #fff;
  text-shadow: 3px 3px 0 #ff007f, -2px -2px 0 #00ffff;
  margin: 0 0 2rem 0;
}

.nav-central {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

.nav-btn {
 background: #ff007f;
  color: #000;
  text-decoration: none;
  padding: 0.6rem 1.5rem;
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  border: none;
  box-shadow: 4px 4px 0 #fff;
  transition: all 0.15s ease;
  display: inline-block;
}

.nav-btn:hover, .router-link-active {
  box-shadow: 0 0 10px #ff007f;
  transform: translateY(2px);
  color: #000; 
}

.nav-btn:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 #fff;
  background: #00ffff;
}

.skip-link { position: absolute; left: -999px; }
.skip-link:focus { left: 1rem; top: 1rem; background: #fff; color: #000; z-index: 999; padding: 1rem; }
</style>