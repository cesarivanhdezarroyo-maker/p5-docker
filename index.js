const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>¡Hola desde p5-docker v2! 🐳</h1>
    <p>Desplegado automáticamente con GitHub Actions</p>
    <p>Versión: 1.0</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});