import NumerosMem from '../model/DAOs/NumerosMem.js'

class ServicioNumeros {
  constructor() {
    this.numerosMem = new NumerosMem()
  }

  async guardarNumero(numero) {
    return await this.numerosMem.guardarNumero(numero)
  }

  async obtenerNumeros() {
    const lista = await this.numerosMem.obtenerNumeros()
    return lista.map(n => n.numero)
  }

  async obtenerPromedio() {
    const lista = await this.numerosMem.obtenerNumeros()
    if (lista.length === 0) return 0
    const total = lista.reduce((acc, n) => acc + n.numero, 0)
    return total / lista.length
  }

  async obtenerMinMax() {
    const lista = await this.numerosMem.obtenerNumeros()
    if (lista.length === 0) return { min: null, max: null }

    const valores = lista.map(n => n.numero)
    return {
      min: Math.min(...valores),
      max: Math.max(...valores)
    }
  }

  async obtenerCantidad() {
    const lista = await this.numerosMem.obtenerNumeros()
    return lista.length
  }
}

export default ServicioNumeros
