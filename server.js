import express from 'express'
import RouterNumeros from './router/numeros.js'

const app = express()

// Middlewares
app.use(express.static('public'))
app.use(express.json())

// Routers
const routerNumeros = new RouterNumeros()
app.use('/numeros', routerNumeros.start())

// Servidor
const PORT = 8080
const server = app.listen(PORT, () =>
  console.log(`Servidor express escuchando en http://localhost:${PORT}`)
)
server.on('error', err => console.log('Error en servidor express:', err))
