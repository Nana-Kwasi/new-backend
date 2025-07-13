const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const FnbBranch = sequelize.define('FnbBranch', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    branch_name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    branch_code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    }
  }, {
    tableName: 'fnb_branches',
    timestamps: true, // No timestamps in the actual table
    underscored: true
  });

  return FnbBranch;
}; 