const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Script = sequelize.define("Script", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    project_id: {
        type: DataTypes.INTEGER, 
        allowNull: false,
        unique: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    }
});

module.exports = Script;