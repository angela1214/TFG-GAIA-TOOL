const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');
const Factor = require('./factor.model.js');
const Indicator = require('./indicator.model.js');
const Process = require('./process.model.js');

class ProcessIndicatorFactor extends Model { }

ProcessIndicatorFactor.init(
    {
        factor: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Factor,
                key: 'id'
            }
        },
        indicator: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Indicator,
                key: 'id'
            }
        },
        process: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Process,
                key: 'id'
            }
        }
    },
    {
        sequelize,
        modelName: 'ProcessIndicatorFactor',
        tableName: 'process_indicator_factor',
        timestamps: false,
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['process', 'indicator', 'factor']
            }
        ],
        primaryKey: false,
    },
);

ProcessIndicatorFactor.removeAttribute('id');
ProcessIndicatorFactor.primaryKeyAttributes = ['process', 'indicator', 'factor'];

module.exports = ProcessIndicatorFactor;