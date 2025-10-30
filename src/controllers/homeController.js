exports.homePage = (req, res) => {
  res.render("index", { titulo: "Bem-vindo ao Servidor Express 😎" });
};

exports.apiMessage = (req, res) => {
  res.json({
    status: "success",
    message: "Olá, você acessou a API!"
  });
};
