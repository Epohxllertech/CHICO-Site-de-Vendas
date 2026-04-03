const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  marca: { type: String, required: true }, // Ex: 'Avon', 'DeMillus'
  preco: { type: Number, required: true },
  descricao: { type: String, required: true },
  imagemUrl: { type: String, required: true }, // Link da foto do catálogo
  categoria: { type: String, enum: ['Maquiagem', 'Lingerie', 'Perfume', 'Acessórios'] },
  estoque: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);