import express from 'express'
import { sequelize } from './database.js'
import { produtoRoutes } from './routes/produtosRoutes.js'
import { livroRoutes } from './routes/livroRoutes.js'
import cors from 'cors'

const app = express()

app.use(cors())

app.use(express.json())//precisa colocar senão dá erro no postman

app.use ('/produtos' , produtoRoutes) //aqui que fica o nome da rota raiz

app.use ('/livros' , livroRoutes) //aqui que fica o nome da rota raiz

    
async function iniciar() { //função p chamar o BD
    try {
        await sequelize.sync()
        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000")
        })
    } catch (erro) {
        console.error(erro.message)
    }

}
iniciar() //to chamando a função de cima


