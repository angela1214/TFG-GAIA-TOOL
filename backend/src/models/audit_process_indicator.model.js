const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');
const Audit = require('./audit.model.js');
const Process = require('./process.model.js');
const Indicator = require('./indicator.model.js');

class AuditProcessIndicator extends Model { }

AuditProcessIndicator.init(
    {
        audit_id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Audit,
                key: 'id'
            }
        },
        process_id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Process,
                key: 'id'
            }
        },
        indicator_id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Indicator,
                key: 'id'
            }
        },
        real_value: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        ideal_value: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        normalized_value: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        weight: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        }
    },
    {
        sequelize,
        modelName: 'AuditProcessIndicator',
        tableName: 'audit_process_indicator',
        timestamps: false,
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['audit_id', 'process_id', 'indicator_id']
            }
        ],
        primaryKey: false,
    }
);

AuditProcessIndicator.removeAttribute('id');
AuditProcessIndicator.primaryKeyAttributes = ['audit_id', 'process_id', 'indicator_id'];

module.exports = AuditProcessIndicator;