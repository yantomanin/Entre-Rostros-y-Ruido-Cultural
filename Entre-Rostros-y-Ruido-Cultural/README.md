# Entre Rostros y Ruido Cultural

**Práctica 2: Creación de una web de Net Art con Vue 3**

*Autores: Joaquín Torres y Lionel Collazos. Los cambios desde la versión original están, paso a paso, en el historial de commits.*

Web: https://yantomanin.github.io/Entre-Rostros-y-Ruido-Cultural/

Vídeo de demostración: [media/demo-web.mp4](media/demo-web.mp4)

## Descripción del proyecto

"Entre Rostros y Ruido Cultural" es una experiencia interactiva de Net Art que explora la identidad cultural entre migrantes (Perú) y nativos (España). Dos personajes en blanco y negro esconden prendas que brillan con colores neón (estilo chicha) y datos culturales que el visitante descubre al explorar.

La obra cambia con cada visita: el botón **Remezclar** intercambia al azar torsos y gorros entre los dos personajes, porque la identidad no es fija, se mezcla y se comparte.

## Qué se puede hacer

- **Explorar:** al pasar el ratón (o el tabulador) por la ropa, la prenda brilla y aparece una ficha con un dato cultural.
- **Remezclar:** cada clic elige una de cuatro combinaciones (normal, torsos, gorros o ambos), con un efecto glitch y un dado que gira.
- **Sobre la obra:** una segunda página explica la pieza y reúne todas las fichas en texto.
- **Pausar animaciones:** un botón fijo abajo a la derecha para todo el movimiento.

## Tecnologías utilizadas

- **Vue 3 + Vite:** framework principal y empaquetador.
- **Vue Router:** dos páginas, la obra (`/`) y «Sobre la obra» (`/sobre-la-obra`).
- **Pico.css:** estilos base y accesibilidad.
- **Anime.js:** movimiento de las prendas, glitch y dado.
- **Datos:** archivos JSON locales para personajes, ropa y fichas culturales.

## Accesibilidad

- Zonas interactivas con `<button>`, navegables con teclado.
- Texto alternativo que cambia con cada mezcla y avisos con `aria-live`.
- Botón de pausa y respeto de «reducir movimiento» (`prefers-reduced-motion`).
- Glitch con menos de tres destellos por segundo.

## Cómo ejecutar el proyecto en local

1. Clona este repositorio.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre http://localhost:5173 en tu navegador.

## Publicación

Cada vez que se sube un cambio a la rama `main`, GitHub Actions construye la web y la publica en GitHub Pages (`.github/workflows/deploy.yml`).

## Inspiración

- [Cameron's World](https://www.cameronsworld.net/) (Net Art)
- [Gomsen Solutions](https://www.gomsen.com/es/) (accesibilidad)
- [Plantilla Pixy de bslthemes](https://miller.bslthemes.com/pixy-demo/demo.html) (cursor que sigue al ratón)
