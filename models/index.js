const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create Sequelize instance with provided credentials
const sequelize = new Sequelize(
  'visitorslog', // database
  'devuser01',   // username
  'devuser0124', // password
  {
    host: '172.29.18.103',
    port: 5432,
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Import models
const AdminUser = require('./AdminUser')(sequelize);
const User = require('./User')(sequelize);
const FnbBranch = require('./FnbBranch')(sequelize);
const VisitorLog = require('./VisitorLog')(sequelize);

// Define associations
// Add associations here if needed in the future

// Initialize database and create tables
const initializeDatabase = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Sync all models with database
    await sequelize.sync({ force: false }); // Set force: true to drop and recreate tables
    console.log('Database tables synchronized successfully.');

    // Seed initial data
    await seedInitialData();
    console.log('Initial data seeded successfully.');

  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

// Seed initial data
const seedInitialData = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await AdminUser.findOne({
      where: { email: 'admin@fnb.com' }
    });

    if (!existingAdmin) {
      // Create admin user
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

    // Check if branches already exist
    const existingBranches = await FnbBranch.count();
    
    if (existingBranches === 0) {
      // Create initial branches
      const initialBranches = [
        { branch_name: 'ACCRA BRANCH', branch_code: 'ACC' },
        { branch_name: 'MAKOLA BRANCH', branch_code: 'MAK' },
        { branch_name: 'TEMA BRANCH (COMM)', branch_code: 'TEM' },
        { branch_name: 'AIRPORT BRANCH', branch_code: 'AIR' },
        { branch_name: 'MARKET CIRCLE BRANCH TAKORADI', branch_code: 'MCT' },
        { branch_name: 'ADUM BRANCH KUMASI', branch_code: 'ADU' },
        { branch_name: 'WEST HILLS MALL', branch_code: 'WHM' },
        { branch_name: 'JUNCTION SHOPPING CENTRE BRANCH', branch_code: 'JSC' },
        { branch_name: 'TEMA BRANCH (COMM 11)', branch_code: 'TEM11' },
        { branch_name: 'ACHIMOTA MALL BRANCH', branch_code: 'ACM' },
        { branch_name: 'ACCRA MALL BRANCH', branch_code: 'ACCM' },
        { branch_name: 'KEJETIA BRANCH', branch_code: 'KEJ' }
      ];

      await FnbBranch.bulkCreate(initialBranches);
      console.log('Initial branches created successfully');
    }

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