const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Puxa o molde que criamos
// Esta linha define o "final" da URL
router.get('/teste', (req, res) => {
    res.send('As rotas de produtos estão ativas! 🚀');
});

module.exports = router;


// ROTA 1: Cadastrar um novo produto (POST)
router.post('/add', async (req, res) => {
  try {
    const Product = require('../models/Product'); // Puxa o molde
    const novoItem = new Product(req.body); // Pega os dados que vamos enviar
    const salvo = await novoItem.save(); // Grava no MongoDB
    res.status(201).json(salvo); // Devolve o produto com o ID do banco
  } catch (err) {
    res.status(400).json({ erro: "Erro ao cadastrar: " + err.message });
  }
});

// ROTA 2: Listar todos os produtos (GET)
router.get('/todos', async (req, res) => {
    try {
    const produtos = await Product.find();
    res.json(produtos);
  // ... dentro do catch
} catch (err) {
    // Isso vai mostrar no Thunder Client o erro real (ex: "campo nome é obrigatório")
    res.status(400).json({ erro: err.message }); 
}
});

module.exports = router;