const { sql, connectDB } = require('./config/db');

async function checkUsers() {
  try {
    const pool = await connectDB();
    const result = await pool.request().query('SELECT id, email, password, role FROM Users');
    console.log('--- USERS IN DATABASE ---');
    console.log(JSON.stringify(result.recordset, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkUsers();
