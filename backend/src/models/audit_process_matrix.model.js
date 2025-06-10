const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');
const Audit = require('./audit.model.js');
const Process = require('./process.model.js');
const Indicator = require('./indicator.model.js');

class AuditProcessMatrix extends Model { }

AuditProcessMatrix.init(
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
        indicator1_id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Indicator,
                key: 'id'
            }
        },
        indicator2_id: {
            type: DataTypes.SMALLINT.UNSIGNED,
            allowNull: false,
            references: {
                model: Indicator,
                key: 'id'
            }
        },
        element: {
            type: DataTypes.DECIMAL(10, 3),
            allowNull: false
        },
    },
    {
        sequelize,
        modelName: 'AuditProcessMatrix',
        tableName: 'audit_process_matrix',
        timestamps: false,
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['audit_id', 'process_id', 'indicator1_id', 'indicator2_id']
            }
        ],
        primaryKey: false,
    }
);

AuditProcessMatrix.removeAttribute('id');
AuditProcessMatrix.primaryKeyAttributes = ['audit_id', 'process_id', 'indicator1_id', 'indicator2_id'];

module.exports = AuditProcessMatrix;