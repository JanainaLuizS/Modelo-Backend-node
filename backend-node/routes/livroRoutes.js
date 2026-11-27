import { Router } from "express";
import { cadastrarLivro, atualizarLivro, listarLivro, buscarPorId, excluirLivro } from '../controllers/livroController.js'


export const livroRoutes = Router() // arruma a rotas por nós

livroRoutes.post('/', cadastrarLivro)  //essa rota /Livros,chama a função no controller p cadastra e precisa usar o body vc deve colocar o nome e trará está resposta 
livroRoutes.put('/:id', atualizarLivro) //vai atualizar pelo id os Livros 
livroRoutes.get('/', listarLivro) //vai listar os Livros   
livroRoutes.get('/:id', buscarPorId)  //vai buscar pelo id os Livros   
livroRoutes.delete('/:id',excluirLivro) //vai deletar pelo id os produtos 