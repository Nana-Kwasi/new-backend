const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const VisitorLog = sequelize.define('VisitorLog', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    timeIn: {
      type: DataTypes.TIME,
      allowNull: false,
      field: 'timeIn' // Explicitly map to the camelCase column name
    },
    timeOut: {
      type: DataTypes.TIME,
      allowNull: true,
      field: 'timeOut' // Explicitly map to the camelCase column name
    },
    department: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    company: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    picture: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    telephone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    purpose: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    branch: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    branchName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'branchName' // Explicitly map to the camelCase column name
    }
  }, {
    tableName: 'visitor_log',
    timestamps: false, // No timestamps in the actual table
    underscored: false, // Column names are in camelCase
    freezeTableName: true
  });

  return VisitorLog;
}; 