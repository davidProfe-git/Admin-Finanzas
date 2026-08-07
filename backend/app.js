const express = require("express")
const app = express()

app.get('/ingenieria', (req, res) => {
  res.send('<h1>Hello Chamo!</h1>')
})

app.listen(3000, () => {
  console.log(`este mensaje es por consola`)
})



