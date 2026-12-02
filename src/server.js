const express = require("express");
const app = express();

require("dotenv").config();

const sequelize = require("./config/database");

const { Profile, Project, Script, User } = require("./models/index");

const PORT = process.env.PORT;

app.get("/status", (req, res) => {
    res.send("AutoShort Studio funcionando");
}); 

sequelize.sync()
    .then(() => {
        console.log("Banco de dados sincronizado com sucesso");

        app.listen(PORT, () => {
            console.log(`AutoShort Studio rodando na porta ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Erro ao sincronizar com o banco:", error);
    });

