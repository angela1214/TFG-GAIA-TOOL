const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');
const Audit = require('./audit.model.js');
const Process = require('./process.model.js');

class AuditProcess extends Model { }

AuditProcess.init(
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
    index: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
  },
  {
    sequelize,
    modelName: 'AuditProcess',
    tableName: 'audit_process',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        unique: true,
        fields: ['audit_id', 'process_id']
      }
    ],
    primaryKey: false,
  }
);

AuditProcess.removeAttribute('id');
AuditProcess.primaryKeyAttributes = ['audit_id', 'process_id'];

module.exports = AuditProcess;