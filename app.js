require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');

// 1. IMPORTAR AS ROTAS (Apenas UMA vez aqui no topo!)
const productRoutes = require('./routes/productRoutes');

const app = express();

// 2. MIDDLEWARES
app.use(helmet());
app.use(cors());
app.use(express.json());

// 3. CONEXÃO MONGODB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("🚀 AORUS CONECTADA AO MONGODB!"))
  .catch((err) => console.error("❌ ERRO NO BANCO:", err));

// 4. ATIVAR AS ROTAS (Onde o prefixo /api/produtos é criado)
app.use('/api/produtos', productRoutes);

// 5. ROTA DE TESTE DIRETA (Para garantir que o servidor ouve o navegador)
app.get('/', (req, res) => {
  res.send('<h1>GlamHub Digital Rodando! 🛡️</h1>');
});

// 6. START
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`📡 Servidor voando na porta ${PORT}`);
});