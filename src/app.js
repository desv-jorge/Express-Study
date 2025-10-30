const express = require("express");
const path = require("path");
const routes = require("./routes/index");

const app = express();
const PORT = 3000;

// Configura EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware para log simples
app.use((req, res, next) => {
  console.log(`${req.method} - ${req.url}`);
  next();
});

// Arquivos estáticos
app.use(express.static("public"));

// Rotas
app.use("/", routes);

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
