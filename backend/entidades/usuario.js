const { DataTypes } = require('sequelize')
const { sequelize } = require('../config')

const Usuario = sequelize.define('Usuario', {
    codigo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(80),
        allowNull: false,
        unique: true
    },
    senha: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    tipo: {
        type: DataTypes.STRING(1),
        allowNull: false,
        defaultValue: 'U',
        validate: { isIn: [['A', 'U']] }
    }
}, {
    tableName: 'usuarios',
    timestamps: false
})

module.exports = Usuario
