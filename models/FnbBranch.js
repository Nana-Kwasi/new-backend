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
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'fnb_branches',
    timestamps: false, // No timestamps in the actual table
    underscored: true
  });

  // Static method to seed initial branches
  FnbBranch.seedInitialBranches = async function() {
    await FnbBranch.bulkCreate([
      { branch_name: 'ACCRA BRANCH', branch_code: '330102' },
      { branch_name: 'MAKOLA BRANCH', branch_code: '330111' },
      { branch_name: 'TEMA BRANCH (COMM', branch_code: '330120' },
      { branch_name: 'AIRPORT BRANCH', branch_code: '330119' },
      { branch_name: 'MARKET CIRCLE BRANCH TAKORADI', branch_code: '330401' },
      { branch_name: 'ADUM BRANCH KUMASI', branch_code: '330601' },
      { branch_name: 'WEST HILLS MALL', branch_code: '330108' },
      { branch_name: 'JUNCTION SHOPPING CENTRE BRANCH', branch_code: '330101' },
      { branch_name: 'TEMA BRANCH (COMM 11)', branch_code: '330112' },
      { branch_name: 'ACHIMOTA MALL BRANCH', branch_code: '330107' },
      { branch_name: 'ACCRA MALL BRANCH', branch_code: '330106' },
      { branch_name: 'KEJETIA BRANCH', branch_code: '330602' }
    ], { ignoreDuplicates: true });
  };

  return FnbBranch;
}; 