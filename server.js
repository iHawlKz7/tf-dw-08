const express = require('express');
const routes = require('./routes');

const app = express();

app.use(express.json());
app.use(routes);

app.get('/', (req, res) => {
  return res.json({ message: 'Servidor rodando 🚀' });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
