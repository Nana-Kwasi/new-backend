const { Pool } = require('pg');

const pool = new Pool({
  user: 'devuser01',
  host: '172.29.18.103',
  database: 'visitorslog',
  password: 'devuser0124',
  port: 5432,
});

async function checkTableStructure() {
  try {
    console.log('🔍 Checking visitor_log table structure...\n');
    
    // Get column information
    const result = await pool.query(`
      SELECT 
        column_name,
        data_type,
        is_nullable,
        column_default
      FROM information_schema.columns 
      WHERE table_name = 'visitor_log' 
      ORDER BY ordinal_position;
    `);
    
    console.log('📋 visitor_log table columns:');
    console.log('Column Name | Data Type | Nullable | Default');
    console.log('------------|-----------|----------|---------');
    
    result.rows.forEach(row => {
      console.log(`${row.column_name.padEnd(12)} | ${row.data_type.padEnd(9)} | ${row.is_nullable.padEnd(8)} | ${row.column_default || 'NULL'}`);
    });
    
    console.log('\n🔍 Checking fnb_branches table structure...\n');
    
    const branchResult = await pool.query(`
      SELECT 
        column_name,
        data_type,
        is_nullable,
        column_default
      FROM information_schema.columns 
      WHERE table_name = 'fnb_branches' 
      ORDER BY ordinal_position;
    `);
    
    console.log('📋 fnb_branches table columns:');
    console.log('Column Name | Data Type | Nullable | Default');
    console.log('------------|-----------|----------|---------');
    
    branchResult.rows.forEach(row => {
      console.log(`${row.column_name.padEnd(12)} | ${row.data_type.padEnd(9)} | ${row.is_nullable.padEnd(8)} | ${row.column_default || 'NULL'}`);
    });
    
  } catch (error) {
    console.error('❌ Error checking table structure:', error);
  } finally {
    await pool.end();
  }
}

checkTableStructure(); 