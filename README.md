# 🚀 Servidor Node.js com Express | MVC + EJS

Projeto Node.js utilizando **Express**, arquitetura **MVC**, templates **EJS** e uma mini API consumida na própria interface.
Ideal para estudo e portfólio.

---

## 📌 Funcionalidades

* ✅ Estrutura MVC organizada
* ✅ Template Engine (EJS)
* ✅ Middleware de log
* ✅ API interna com retorno JSON
* ✅ Página estilizada
* ✅ Consumo da API em tempo real no front-end
* ✅ Arquivos estáticos (CSS)

---

## 🧱 Estrutura de pastas

```
src/
 ├─ controllers/
 │   └─ homeController.js
 ├─ routes/
 │   └─ index.js
 ├─ views/
 │   └─ index.ejs
 └─ app.js
public/
 └─ style.css
package.json
```

---

## 🛠 Tecnologias utilizadas

* Node.js
* Express
* EJS
* JavaScript
* HTML & CSS

---

## ▶️ Como executar o projeto

```bash
# Instalar dependências
npm install

# Iniciar o servidor
npm start
```

Acesse no navegador:

```
http://localhost:3000
```

---

## 🌐 Endpoints

| Método | Rota           | Descrição           |
| ------ | -------------- | ------------------- |
| GET    | `/`            | Página inicial      |
| GET    | `/api/message` | Retorna JSON da API |

---

## 📎 Exemplo de resposta da API

```json
{
  "status": "success",
  "message": "Olá, você acessou a API!"
}
```

---

## 🎯 Objetivo do projeto

Este projeto tem como propósito servir de base para aprender:

* Estruturação de aplicações com Express
* Renderização com EJS
* Consumo de API dentro da interface
* Organização em MVC

---

## 👨‍💻 Autor

**Nathanael Jorge**
📌 Desenvolvedor em formação | ADS – UEPB

---

## 📌 Próximos passos (roadmap)

* [ ] Adicionar banco de dados (SQLite ou MongoDB)
* [ ] Criar sistema de login simples
* [ ] Criar testes com Jest
* [ ] Deploy no Render/Vercel
* [ ] Documentação da API com Swagger