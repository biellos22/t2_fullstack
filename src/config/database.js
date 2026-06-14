const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.SQL_DB_NAME,
  process.env.SQL_DB_USER,
  process.env.SQL_DB_PASS,
  {
    host: process.env.SQL_DB_HOST,
    dialect: 'postgres',
    logging: false, 
  }
);

module.exports = sequelize;