const mongoose = require('mongoose');

const connectNoSQL = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Ligação ao MongoDB bem-sucedida.');
  } catch (erro) {
    console.error('❌ Erro ao ligar ao MongoDB:', erro);
    process.exit(1);
  }
};

module.exports = connectNoSQL;