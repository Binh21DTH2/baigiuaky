const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=YUUTB\\MSSQLSERVER01;Database=phong_luxury_hotel;Trusted_Connection=yes;'
};

const checkData = async () => {
  try {
    const pool = await sql.connect(config);
    console.log('✅ Connected to DB.');
    
    // Check tables
    const tableResult = await pool.request().query("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE='BASE TABLE'");
    console.log('Tables:', tableResult.recordset.map(r => r.TABLE_NAME));

    // Check Rooms count
    if (tableResult.recordset.some(r => r.TABLE_NAME === 'Rooms')) {
      const roomCount = await pool.request().query("SELECT COUNT(*) as count FROM Rooms");
      console.log('Number of Rooms:', roomCount.recordset[0].count);
    } else {
      console.log('❌ Rooms table does not exist!');
    }

    pool.close();
  } catch (err) {
    console.error('❌ Error:', err);
  }
};

checkData();
