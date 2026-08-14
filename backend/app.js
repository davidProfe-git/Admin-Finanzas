const express = require("express")
const app = express()
const puerto = 4000

app.get('/ingenieria', (request, response) => {
  response.send('<h1>Hello Chamo!</h1>')
})

app.listen(puerto, () => {
  console.log(`el servidor esta escuchando en el puerto: ${puerto}`)
})



