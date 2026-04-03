const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=YUUTB\\MSSQLSERVER01;Database=phong_luxury_hotel;Trusted_Connection=yes;'
};

const connectDB = async () => {
  try {
    const pool = await sql.connect(config);
    console.log('✅ Đã kết nối tới SQL Server (Windows Authentication) thành công!');
    return pool;
  } catch (err) {
    console.error('❌ Lỗi kết nối SQL Server:', err.message || err);
    process.exit(1);
  }
};

module.exports = { sql, connectDB, config };
