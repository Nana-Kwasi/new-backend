const { initializeDatabase, AdminUser, User, FnbBranch, VisitorLog } = require('./models');

async function testDatabase() {
  try {
    console.log('🚀 Testing database connection and table creation...\n');

    // Initialize database
    await initializeDatabase();
    console.log('✅ Database initialized successfully\n');

    // Test AdminUser model
    console.log('📋 Testing AdminUser model...');
    const adminCount = await AdminUser.count();
    console.log(`Found ${adminCount} admin users`);

    const adminUser = await AdminUser.findOne({
      where: { email: 'admin@fnb.com' }
    });
    if (adminUser) {
      console.log('✅ Admin user found:', adminUser.email);
      console.log('Branches:', adminUser.branches.length);
    }
    console.log('');

    // Test FnbBranch model
    console.log('🏢 Testing FnbBranch model...');
    const branchCount = await FnbBranch.count();
    console.log(`Found ${branchCount} branches`);

    const branches = await FnbBranch.findAll({
      order: [['branch_name', 'ASC']]
    });
    console.log('Branch names:');
    branches.forEach(branch => {
      console.log(`  - ${branch.branch_name} (${branch.branch_code})`);
    });
    console.log('');

    // Test User model
    console.log('👥 Testing User model...');
    const userCount = await User.count();
    console.log(`Found ${userCount} users`);
    console.log('');

    // Test VisitorLog model
    console.log('📝 Testing VisitorLog model...');
    const visitorCount = await VisitorLog.count();
    console.log(`Found ${visitorCount} visitor logs`);
    console.log('');

    console.log('🎉 All tests passed! Database is ready for use.');

  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
}

// Run the test
testDatabase(); 