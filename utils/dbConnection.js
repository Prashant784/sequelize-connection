const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('school', 'root', '12345', {
    host: 'localhost',
    dialect: 'mysql',
});

sequelize.authenticate()
    .then(() => console.log('Connected to MySQL via Sequelize'))
    .catch(err => console.error('Unable to connect:', err));

module.exports = sequelize;
