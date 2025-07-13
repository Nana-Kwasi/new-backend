require('dotenv').config(); 
const pool = require('../db');
const bcrypt = require('bcrypt');

async function createAdminUser() {
  try {
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'admin_users'
      );
    `);
    
    if (!tableCheck.rows[0].exists) {
      console.log('Creating admin_users table...');
      
      await pool.query(`
        CREATE TABLE admin_users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          branches TEXT[] NOT NULL,
          role VARCHAR(50) DEFAULT 'user',
          created_at TIMESTAMP DEFAULT NOW(),
          last_login TIMESTAMP
        );
      `);
      
      console.log('Table created successfully');
    } else {
      console.log('Table admin_users already exists');
    }

    const email = 'admin@fnb.com';
    const password = 'password12345'; 
    
    const userCheck = await pool.query(
      'SELECT * FROM admin_users WHERE email = $1',
      [email]
    );
    
    if (userCheck.rows.length > 0) {
      console.log(`Admin user ${email} already exists`);
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Hardcoded branches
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

    await pool.query(
      'INSERT INTO admin_users (email, password, branches, role) VALUES ($1, $2, $3, $4)',
      [email, hashedPassword, branches, 'admin']
    );
    
    console.log(`Admin user ${email} created successfully with access to branches:`, branches);
    console.log('Please change the default password after first login!');
    
  } catch (err) {
    console.error('Error creating admin user:', err);
  } finally {
    pool.end();
  }
}

createAdminUser();
