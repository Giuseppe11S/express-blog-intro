
// import express
const express = require('express');

// utilizzo di express
const app = express();

// numero della porta che andrà nell'indirzzo http
const port = 3000;

// importo il file contenente l'array di oggetti
const posts = require('./post');

// impostiamo una rotta 
app.get('/', (req, res) => {
  res.send('<h1> Server del mio blog </h1> ')
})

// rotta bacheca con array di oggetti post 
app.get('/bacheca', (req, res) => {
  res.json(posts); 
});

// tutti i file dentro la cartella public saranno accessibili dal browser
app.use(express.static('public'));

// avvio del server
app.listen(port, () => {
  console.log(`Server in ascolto su http://localhost:${port}`);
});
