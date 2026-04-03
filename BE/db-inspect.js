const { sql, connectDB } = require('./config/db');

async function inspect() {
  try {
    const pool = await connectDB();
    const result = await pool.request().query(`
      SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_CATALOG = 'phong_luxury_hotel'
      ORDER BY TABLE_NAME, ORDINAL_POSITION;
    `);
    
    const tables = {};
    result.recordset.forEach(row => {
      if (!tables[row.TABLE_NAME]) tables[row.TABLE_NAME] = [];
      tables[row.TABLE_NAME].push(`${row.COLUMN_NAME} (${row.DATA_TYPE})`);
    });
    
    console.log(JSON.stringify(tables, null, 2));
    process.exit(0);
  } catch(e) {
    console.error(e);
    process.exit(1);
  }
}

inspect();
