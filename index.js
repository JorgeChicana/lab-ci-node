const express = require("express");
const app = express();

// Railway define PORT automáticamente
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("¡Hola desde Node.js en Railway + GitHub Actions!");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
