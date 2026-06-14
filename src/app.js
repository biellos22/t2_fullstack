const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express'); 
const swaggerDocument = require('./swagger.json'); 

const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');
const carroRoutes = require('./routes/carro.routes');
const motoRoutes = require('./routes/moto.routes');
const marcaRoupaRoutes = require('./routes/marcaRoupa.routes');

const app = express();

app.use(helmet()); 
app.use(cors());
app.use(express.json()); 

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: { erro: 'Muitas requisições deste IP, tente novamente mais tarde.' }
});
app.use('/api/', limiter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', userRoutes); 
app.use('/api/carros', carroRoutes);
app.use('/api/motos', motoRoutes);             
app.use('/api/marcas-roupa', marcaRoupaRoutes); 

module.exports = app;