const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  'visitorslog', 
  'devuser01',   
  'devuser0124', 
  {
    host: '172.29.18.103',
    port: 5432,
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const AdminUser = require('./AdminUser')(sequelize);
const User = require('./User')(sequelize);
const FnbBranch = require('./FnbBranch')(sequelize);
const VisitorLog = require('./VisitorLog')(sequelize);


const initializeDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    await sequelize.sync({ force: false }); // Set force: true to drop and recreate tables
    console.log('Database tables synchronized successfully.');

    await seedInitialData();
    console.log('Initial data seeded successfully.');

  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

const seedInitialData = async () => {
  try {
    const existingAdmin = await AdminUser.findOne({
      where: { email: 'admin@fnb.com' }
    });

    if (!existingAdmin) {
      const bcrypt = require('bcrypt');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password12345', salt);

      const branches = [
        'ACCRA BRANCH',
        'MAKOLA BRANCH',
        'TEMA BRANCH (COMM',
        'AIRPORT BRANCH',
        'MARKET CIRCLE BRANCH TAKORADI',
        'ADUM BRANCH KUMASI',
        'WEST HILLS MALL',
        'JUNCTION SHOPPING CENTRE BRANCH',
        'TEMA BRANCH (COMM 11)',
        'ACHIMOTA MALL BRANCH',
        'ACCRA MALL BRANCH',
        'KEJETIA BRANCH'
      ];

      await AdminUser.create({
        email: 'admin@fnb.com',
        password: hashedPassword,
        branches: branches,
        role: 'admin'
      });

      console.log('Admin user created successfully');
    }

    await FnbBranch.seedInitialBranches();
    console.log('Initial branches created successfully');

  } catch (error) {
    console.error('Error seeding initial data:', error);
    throw error;
  }
};

module.exports = {
  sequelize,
  initializeDatabase,
  AdminUser,
  User,
  FnbBranch,
  VisitorLog
}; 