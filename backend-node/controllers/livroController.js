import { Livro } from "../models/Livro.js";


export async function cadastrarLivro(req, res) {
     const livro = {
            titulo: req.body.titulo,
            autor: req.body.autor,
            anoPublicacao: req.body.anoPublicacao
        }
    
        if (!livro.titulo.trim()) {   //se no body tiver algo vazio cai nessa validação do if, o código será interrompido, pois tem um erro
            return res.status(400).json(
                {
                    "mensagem": "Título é obrigatório"
                }
            )
        }
    
        try {//o try significa que vai tentaar cadastrar , se não conseguir aparecer essa msgem docatch
            const livroCadastrado = await Livro.create(livro)
            res.status(201).json(livroCadastrado)
        } catch (erro) {
            res.status(500).send("Erro ao cadastrar livro")
        }
    
    
}

export async function atualizarLivro(req, res) {
      const dadosAtualizados = {
            titulo: req.body.titulo,
            autor: req.body.autor,
            anoPublicacao: req.body.anoPublicacao
        }
    
        if (!dadosAtualizados.titulo){
            return res.status(400).json({ 'mensagem': 'Título é obrigatório' })
        }
        try {
            const livro = await Livro.findByPk(req.params.id)
    
            if (!livro) { //livro minúsculo é que ele encontrou pelo id, o  objeto
                return res.status(404).json({ 'mensagem': 'livro não encontrado' })
            }
    
            await livro.update(dadosAtualizados)
            res.status(200).json(livro)
    
        } catch (erro) {
            res.status(500).send("Erro ao atualizar livro")
        }

}

export async function listarLivro(req, res) {
     try {
        const livro = await Livro.findAll()
        res.status(200).json(livro)
    } catch (erro) {
        res.status(500).send("Erro ao listar livro")
    }

}

export async function buscarPorId(req, res) {
    try {
            const livro = await Livro.findByPk(req.params.id)
    
            if (!livro) {
                return res.status(400).json({ 'mensagem': 'livro não encontrado' })
            }
    
            res.status(200).json(livro)
        } catch (erro) {
            res.status(500).send("Erro ao listar livro")
        }
    

}

export async function excluirLivro(req, res){

     try {
            const livro = await Livro.findByPk(req.params.id) // Produto maiúsculo é o do model
    
            if (!livro) { //livro minúsculo é que ele encontrou pelo id, o  objeto
                return res.status(400).json({ 'mensagem': 'Livro não encontrado' })
            }
    
            await livro.destroy()
            res.status(204).send()
    
        } catch (erro) {
            res.status(500).send("Erro ao excluir Livro")
        }
    
}