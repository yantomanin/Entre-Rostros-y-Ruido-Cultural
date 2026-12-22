export function elegirAleatorio(lista) {
  if (!Array.isArray(lista) || lista.length === 0) return null
  return lista[Math.floor(Math.random() * lista.length)]
}

export function mezclar(lista) {
  return [...lista].sort(() => Math.random() - 0.5)
}

export function generarMote() {
  const inicio = [
    'Ceviche',
    'Queso',
    'Kebab',
    'Chullo',
    'Boina',
    'Mate',
    'Tapas'
  ]

  const final = [
    'exótico',
    'serranito',
    'andino',
    'madrileño',
    'picante',
    'con pimentón'
  ]

  return `${elegirAleatorio(inicio)} ${elegirAleatorio(final)}`
}