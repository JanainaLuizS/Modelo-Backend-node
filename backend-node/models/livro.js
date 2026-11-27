import { sequelize } from "../database.js"
import { DataTypes } from "sequelize" 

export const Livro = sequelize.define('Livro', {//esse é o model
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    anoPublicacao: DataTypes.INTEGER
}, { tableName: 'livros' })
