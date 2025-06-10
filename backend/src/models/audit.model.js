const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');

const Organization = require('./organization.model.js');

class Audit extends Model {}

Audit.init(
  {
    id: {
      type: DataTypes.SMALLINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    auditor: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    manager: {
      type: DataTypes.SMALLINT.UNSIGNED,
      allowNull: false,
    },
    init_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    frequency: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    organizationId: {
      type: DataTypes.SMALLINT.UNSIGNED,
      allowNull: false,
      references: {
            model: Organization,
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    coefficient: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
  },
  {
    sequelize,
    modelName: 'Audit',
    tableName: 'audits',
    timestamps: false,
  }
);

module.exports = Audit;