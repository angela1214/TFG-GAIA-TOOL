const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');

class Process extends Model { }

Process.init(
    {
        id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,          
        },
        name: {
            type: DataTypes.STRING(70),
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING(200),
            allowNull: true,
        },
        type: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        map: {
            type: DataTypes.BLOB,
            allowNull: true,
        },
        responsible: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: 'Process',
        tableName: 'processes',
        timestamps: false,
    },
);

module.exports = Process;