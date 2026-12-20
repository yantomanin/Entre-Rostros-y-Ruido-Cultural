const KEY = 'entre-rostros-ruido-comentarios-v1'

export function leerComentarios() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function guardarComentario(comentario) {
  const lista = leerComentarios()
  lista.unshift(comentario)
  localStorage.setItem(KEY, JSON.stringify(lista.slice(0, 100)))
}