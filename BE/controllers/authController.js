const { sql } = require('../config/db');

// Đăng ký tài khoản (Register)
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const pool = await sql.connect();

    // Check email tồn tại
    const checkEmail = await pool.request()
      .input('email', sql.VarChar, email)
      .query('SELECT id FROM Users WHERE email = @email');

    if (checkEmail.recordset.length > 0) {
      return res.status(400).json({ error: 'Email đã được đăng ký!' });
    }

    // Tạo ID & Lưu User
    const newId = `USER-${Date.now()}`;
    await pool.request()
      .input('id', sql.VarChar, newId)
      .input('name', sql.NVarChar, name)
      .input('email', sql.VarChar, email)
      .input('password', sql.VarChar, password) // Chú ý: trong thực tế nên dùng bcrypt
      .input('role', sql.VarChar, 'customer')
      .input('status', sql.VarChar, 'active')
      .query(`
        INSERT INTO Users (id, name, email, password, role, status)
        VALUES (@id, @name, @email, @password, @role, @status)
      `);

    res.status(201).json({
      message: 'Đăng ký thành công',
      user: { id: newId, name, email, role: 'customer' }
    });
  } catch (err) {
    console.error('Lỗi khi đăng ký:', err);
    res.status(500).json({ error: 'Có lỗi xảy ra trên máy chủ.' });
  }
};

// Đăng nhập (Login)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const pool = await sql.connect();

    const result = await pool.request()
      .input('email', sql.VarChar, email)
      .input('password', sql.VarChar, password)
      .query('SELECT id, name, email, phone, role FROM Users WHERE email = @email AND password = @password');

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác' });
    }

    res.status(200).json({
      message: 'Đăng nhập thành công',
      user: result.recordset[0]
    });
  } catch (err) {
    console.error('Lỗi khi đăng nhập:', err);
    res.status(500).json({ error: 'Lỗi máy chủ nội bộ' });
  }
};
