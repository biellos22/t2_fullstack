require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
const connectNoSQL = require('./config/mongoose'); 

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); 
    console.log('✅ Conexão com o PostgreSQL bem-sucedida.');

    await connectNoSQL();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor inicializado na porta ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erro ao ligar às bases de dados:', error);
  }
}

startServer();