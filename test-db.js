const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
  // try {
  //   console.log('Testing database connection...');
    
  //   const connection = await mysql.createConnection({
  //     host: process.env.DB_HOST || 'localhost',
  //     port: parseInt(process.env.DB_PORT || '3306'),
  //     user: process.env.DB_USERNAME || 'root',
  //     password: process.env.DB_PASSWORD || '',
  //   });

  //   console.log('✅ Connected to MySQL server successfully!');

  //   // Test if database exists
  //   const [databases] = await connection.execute('SHOW DATABASES LIKE ?', [process.env.DB_NAME || 'keyword_helper']);
    
  //   if (databases.length === 0) {
  //     console.log(`📝 Creating database: ${process.env.DB_NAME || 'keyword_helper'}`);
  //     await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'keyword_helper'}\``);
  //     console.log('✅ Database created successfully!');
  //   } else {
  //     console.log('✅ Database already exists!');
  //   }

  //   await connection.end();
  //   console.log('🎉 Database setup is ready!');
    
  // } catch (error) {
  //   console.error('❌ Database connection failed:', error.message);
  //   console.log('\n📋 Troubleshooting steps:');
  //   console.log('1. Make sure MySQL server is running');
  //   console.log('2. Check your .env file configuration');
  //   console.log('3. Verify database credentials');
  //   process.exit(1);
  // }
}

testConnection();
