import ServicioNumeros from '../servicio/numeros.js'

class ControladorNumeros {
  constructor() {
    this.servicioNumeros = new ServicioNumeros()
  }

  guardarNumero = async (req, res) => {
    try {
      const numero = req.body
      const guardado = await this.servicioNumeros.guardarNumero(numero)
      res.json(guardado)
    } catch (error) {
      console.log('Error en guardarNumero:', error)
      res.json({})
    }
  }

  obtenerNumeros = async (req, res) => {
    try {
      const numeros = await this.servicioNumeros.obtenerNumeros()
      res.json({ numeros })
    } catch (error) {
      console.log('Error en obtenerNumeros:', error)
      res.json({ numeros: [] })
    }
  }

  obtenerPromedio = async (req, res) => {
    try {
      const promedio = await this.servicioNumeros.obtenerPromedio()
      res.json({ promedio })
    } catch (error) {
      console.log('Error en obtenerPromedio:', error)
      res.json({ promedio: 0 })
    }
  }

  obtenerMinMax = async (req, res) => {
    try {
      const minmax = await this.servicioNumeros.obtenerMinMax()
      res.json(minmax)
    } catch (error) {
      console.log('Error en obtenerMinMax:', error)
      res.json({ min: null, max: null })
    }
  }

  obtenerCantidad = async (req, res) => {
    try {
      const cantidad = await this.servicioNumeros.obtenerCantidad()
      res.json({ cantidad })
    } catch (error) {
      console.log('Error en obtenerCantidad:', error)
      res.json({ cantidad: 0 })
    }
  }
}

export default ControladorNumeros
