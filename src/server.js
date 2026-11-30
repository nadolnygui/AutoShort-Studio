const express = require("express");
const app = express();

require("dotenv").config();

const sequelize = require("./config/database");

const PORT = process.env.PORT;

app.get("/status", (req, res) => {
    res.send("AutoShort Studio funcionando");
}); 

sequelize.authenticate()
    .then(() => {
        console.log("Banco de dados conectado com sucesso");
    })
    .catch((error) => {
        console.log("Erro ao conectar com o banco:", error);
    });

app.listen(PORT, () => {
    console.log(`Autoshort Studio rodando na porta ${PORT}`);
});