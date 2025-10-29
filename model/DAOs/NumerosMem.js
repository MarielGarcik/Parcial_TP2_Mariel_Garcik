class NumerosMem {
  constructor() {
    this.numeros = [] 
  }

  getNext_Id(lista) {
    const lg = lista.length
    return lg ? parseInt(lista[lg - 1].id) + 1 : 1
  }

  // Guarda un número nuevo en memoria
  guardarNumero = async numeroObj => {
    try {
      const id = this.getNext_Id(this.numeros)
      const timestamp = Date.now()
      const numero = Number(numeroObj.numero)

      if (isNaN(numero)) throw new Error('No es un número válido')

      const numeroNew = { id, numero, timestamp }
      this.numeros.push(numeroNew)

      return numeroNew
    } catch (error) {
      console.log('error en guardarNumero:', error)
      let numero = {}
      return numero
    }
  }

  // Devuelve todos los números almacenados
  obtenerNumeros = async () => {
    try {
      return this.numeros
    } catch (error) {
      console.log('error en obtenerNumeros:', error)
      return []
    }
  }
}

export default NumerosMem


  