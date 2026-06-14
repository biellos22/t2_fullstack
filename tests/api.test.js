require('dotenv').config();

const request = require('supertest');
const app = require('../src/app');
const sequelize = require('../src/config/database');
const mongoose = require('mongoose');

let tokenAutenticacao = '';

describe('Testes de Integração da API Híbrida', () => {
  
  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    const mongoUriTeste = process.env.MONGO_URI || 'mongodb://localhost:27017/api_teste_nosql';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUriTeste);
    }
  });

  afterAll(async () => {
    await sequelize.close();
    await mongoose.connection.close();
  });

  it('Deve criar um novo utilizador no banco SQL', async () => {
    const res = await request(app)
      .post('/api/usuarios')
      .send({
        nome: 'Utilizador Teste',
        email: 'teste@escola.com',
        senha: 'senha_super_segura'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toEqual('teste@escola.com');
  });

  it('Deve fazer login e retornar um token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'teste@escola.com',
        senha: 'senha_super_segura'
      });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    
    tokenAutenticacao = res.body.token; 
  });

  it('Deve bloquear o acesso a rotas NoSQL caso não seja enviado o token', async () => {
    const res = await request(app).get('/api/motos');
    
    expect(res.statusCode).toEqual(401);
    expect(res.body.erro).toBeDefined();
  });

  it('Deve criar uma Moto no banco NoSQL utilizando o token JWT', async () => {
    const res = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${tokenAutenticacao}`) 
      .send({
        marca: 'Yamaha',
        modelo: 'MT-07',
        cilindrada: 689
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('_id'); 
    expect(res.body.marca).toEqual('Yamaha');
  });

  it('Deve listar as Motos utilizando o token JWT', async () => {
    const res = await request(app)
      .get('/api/motos')
      .set('Authorization', `Bearer ${tokenAutenticacao}`);
    
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
  });
});