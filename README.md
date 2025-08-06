# New Backend - Sequelize Setup

This backend now uses Sequelize ORM for database management with automatic table creation and data seeding.

## Features

- **Automatic Table Creation**: Tables are created automatically when the server starts
- **Data Seeding**: Initial admin user and branches are created automatically
- **Sequelize Models**: Clean, type-safe database operations
- **Migration Support**: Easy database schema management

## Database Tables

### 1. admin_users
- `id` (Primary Key, Auto Increment)
- `email` (Unique, Required)
- `password` (Hashed, Required)
- `branches` (Array of strings, Required)
- `role` (Default: 'user')
- `created_at` (Timestamp)
- `updated_at` (Timestamp)
- `last_login` (Optional timestamp)

### 2. users_table
- `id` (Primary Key, Auto Increment)
- `email` (Unique, Required)
- `password` (Hashed, Required)
- `branch` (Required)
- `branch_code` (Optional)
- `role` (Default: 'user')
- `is_active` (Boolean, Default: true)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)
- `last_login` (Optional timestamp)

### 3. fnb_branches
- `id` (Primary Key, Auto Increment)
- `branch_name` (Unique, Required)
- `branch_code` (Unique, Required)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### 4. visitor_log
- `id` (Primary Key, Auto Increment)
- `date` (Required)
- `timeIn` (Optional)
- `timeOut` (Optional)
- `department` (Optional)
- `company` (Optional)
- `picture` (Optional, Text)
- `telephone` (Optional)
- `reason` (Optional, Text)
- `purpose` (Optional, Text)
- `name` (Optional)
- `branch` (Optional)
- `branchName` (Optional)

## Initial Data

### Admin User
- **Email**: admin@fnb.com
- **Password**: password12345 (stored as plain text)
- **Role**: admin
- **Branches**: All 12 FNB branches

### Branches
The following branches are automatically created:

1. ACCRA BRANCH (330102)
2. MAKOLA BRANCH (330111)
3. TEMA BRANCH (COMM) (330120)
4. AIRPORT BRANCH (330119)
5. MARKET CIRCLE BRANCH TAKORADI (330401)
6. ADUM BRANCH KUMASI (330601)
7. WEST HILLS MALL (330108)
8. JUNCTION SHOPPING CENTRE BRANCH (330101)
9. TEMA BRANCH (COMM 11) (330112)
10. ACHIMOTA MALL BRANCH (330107)
11. ACCRA MALL BRANCH (330106)
12. KEJETIA BRANCH (330602)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
node server.js
```

The server will automatically:
- Connect to the database
- Create tables if they don't exist
- Seed initial data (admin user and branches)

## Database Configuration

The database connection is configured in `models/index.js`:

```javascript
const sequelize = new Sequelize({
  dialect: PostgresDialect,
  host: '172.29.18.103',
  port: 5432,
  database: 'visitorslog',
  username: 'devuser01',
  password: 'devuser0124',
  logging: console.log,
  define: {
    timestamps: true,
    underscored: true,
  },
});
```

## Model Usage

### AdminUser Model
```javascript
const { AdminUser } = require('./models');

// Find admin by email
const admin = await AdminUser.findByEmail('admin@fnb.com');

// Find admin with branch access
const adminWithBranch = await AdminUser.findByEmailAndBranch('admin@fnb.com', 'ACCRA BRANCH');
```

### User Model
```javascript
const { User } = require('./models');

// Find user by email
const user = await User.findByEmail('user@example.com');

// Find active users
const activeUsers = await User.findActiveUsers();
```

### FnbBranch Model
```javascript
const { FnbBranch } = require('./models');

// Get all branches
const branches = await FnbBranch.getAllBranches();

// Find branch by code
const branch = await FnbBranch.findByCode('330102');
```

### VisitorLog Model
```javascript
const { VisitorLog } = require('./models');

// Find logs by telephone
const logs = await VisitorLog.findByTelephone('+1234567890');

// Find logs by branch
const branchLogs = await VisitorLog.findByBranchCode('330102');

// Check if telephone exists
const exists = await VisitorLog.checkTelephoneExists('+1234567890');
```

## API Endpoints

The existing API endpoints remain unchanged and will work with the new Sequelize models.

## Migration from Raw SQL

The controllers have been updated to use Sequelize models instead of raw SQL queries. The API responses remain the same, ensuring backward compatibility.

## Security Features

- Passwords are stored as plain text (not recommended for production)
- JWT token authentication
- Branch-based access control
- Input validation and sanitization

## Troubleshooting

1. **Database Connection Issues**: Check the database configuration in `models/index.js`
2. **Table Creation Fails**: Ensure the database user has CREATE TABLE permissions
3. **Seeding Fails**: Check if data already exists (seeding is idempotent)

## Production Deployment

For production deployment:
1. Update database credentials in `models/index.js`
2. Set `logging: false` in Sequelize configuration
3. Ensure proper database permissions
4. Consider using environment variables for sensitive data 