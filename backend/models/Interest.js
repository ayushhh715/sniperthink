const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Interest = sequelize.define('Interest', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 255],
    },
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  selected_step: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
}, {
  tableName: 'interests',
  timestamps: true,
  underscored: true,
});

module.exports = Interest;
