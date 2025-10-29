
const f = document.getElementById('f')
const out = document.getElementById('out')

// POST /guarda un número
f.onsubmit = async e => {
  e.preventDefault()
  const numero = Number(f.numero.value)
  await fetch('/numeros/entrada', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numero })
  })
  f.reset()
  out.textContent = 'Número guardado correctamente'
}

// GET /muestra todos los números
document.getElementById('btnEntrada').onclick = async () => {
  const res = await fetch('/numeros/entrada')
  const data = await res.json()
  out.textContent = JSON.stringify(data, null, 2)
}

// GET /promedio 
document.getElementById('btnPromedio').onclick = async () => {
  const res = await fetch('/numeros/promedio')
  const data = await res.json()
  out.textContent = JSON.stringify(data, null, 2)
}

// GET /minmax 
document.getElementById('btnMinMax').onclick = async () => {
  const res = await fetch('/numeros/minmax')
  const data = await res.json()
  out.textContent = JSON.stringify(data, null, 2)
}

// GET /cantidad total de números almacenados
document.getElementById('btnCantidad').onclick = async () => {
  const res = await fetch('/numeros/cantidad')
  const data = await res.json()
  out.textContent = JSON.stringify(data, null, 2)
}
