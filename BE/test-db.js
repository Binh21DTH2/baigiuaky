const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=YUUTB\\MSSQLSERVER01;Database=phong_luxury_hotel;Trusted_Connection=yes;'
};

const testConnection = async () => {
  try {
    const pool = await sql.connect(config);
    console.log('✅ Success!');
    pool.close();
  } catch (err) {
    console.error('❌ Connection failed:', err);
    console.log(JSON.stringify(err, null, 2));
  }
};

testConnection();
