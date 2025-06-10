const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/sequelize.js');

class Indicator extends Model {}

Indicator.init(
  {
    id: {
      type: DataTypes.SMALLINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true,
    },
    dimension: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    formula: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    goal: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    measure: {
      type: DataTypes.STRING(80),
      allowNull: false,
    },
    frequency: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    level: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    sequelize: sequelize,
    modelName: 'Indicator',
    tableName: 'indicators',
    timestamps: false,
  }
);

module.exports = Indicator;
