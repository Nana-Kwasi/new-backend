-- Create users_table
CREATE TABLE IF NOT EXISTS users_table (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  branch VARCHAR(100),
  branch_code VARCHAR(50),
  role VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create visitor_log table
CREATE TABLE IF NOT EXISTS visitor_log (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  "timeIn" TIME NOT NULL,
  "timeOut" TIME,
  department VARCHAR(100),
  company VARCHAR(100),
  picture TEXT,
  telephone VARCHAR(20),
  reason TEXT,
  purpose TEXT,
  name VARCHAR(100),
  branch VARCHAR(50),
  "branchName" VARCHAR(100)
);

-- Create fnb_branches table
CREATE TABLE IF NOT EXISTS fnb_branches (
  id SERIAL PRIMARY KEY,
  branch_name VARCHAR(255) NOT NULL,
  branch_code VARCHAR(50) UNIQUE NOT NULL
);

-- Create admin_users table (if not exists)
CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  branches TEXT[] NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP
); 