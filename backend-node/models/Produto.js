import { sequelize } from "../database.js"
import { DataTypes } from "sequelize" 

export const Produto = sequelize.define('Produto', {//esse é o model
    nome: DataTypes.STRING,
    preco: DataTypes.DECIMAL(10, 2),
    quantidade: DataTypes.INTEGER
}, { tableName: 'produtos' })
