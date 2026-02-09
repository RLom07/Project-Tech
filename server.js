const express = require('express')
const app = express()
const port = 3000


app
    .get('/', onhome)
    .get('/hidden', hidden)
    .get('/users', users)
    .get('/users/:name', specificUser)
    .use(notFound)

function onhome(req, res) {
  res.send('<h1> Hello World! </h1>')
}

function hidden(req, res) {
  res.send('<h1> uhm, this should be hidden </h1>')
}

function users(req, res) {
  res.send('Here are the users')
  console.log(req.params)
}

function specificUser(req, res) {
  res.send('The user you searched is ' + req.params.name)
  console.log(req.params)

  return res.status(404).send('user not found')
}

function notFound(req, res) {
    res.status(404).send('<h1> 404 Page not found </h1>')
}

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})