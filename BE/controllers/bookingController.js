const { sql } = require('../config/db');

// Khách hàng tiến hành đặt phòng
exports.createBooking = async (req, res) => {
  try {
    const { userId, roomId, checkInDate, checkOutDate, nights, guestCount, price, totalPrice, paymentMethod } = req.body;
    const pool = await sql.connect();

    const newId = `BK-${Date.now()}`;
    const status = 'confirmed'; // Giả lập phòng luôn xác nhận thành công

    await pool.request()
      .input('id', sql.VarChar, newId)
      .input('userId', sql.VarChar, userId)
      .input('roomId', sql.VarChar, roomId)
      .input('checkInDate', sql.Date, checkInDate)
      .input('checkOutDate', sql.Date, checkOutDate)
      .input('nights', sql.Int, nights)
      .input('guestCount', sql.Int, guestCount)
      .input('price', sql.Decimal, price)
      .input('totalPrice', sql.Decimal, totalPrice)
      .input('status', sql.VarChar, status)
      .input('paymentMethod', sql.VarChar, paymentMethod || 'cash')
      .query(`
        INSERT INTO Bookings (id, userId, roomId, checkInDate, checkOutDate, nights, guestCount, price, totalPrice, status, paymentMethod)
        VALUES (@id, @userId, @roomId, @checkInDate, @checkOutDate, @nights, @guestCount, @price, @totalPrice, @status, @paymentMethod)
      `);

    res.status(201).json({
      message: 'Đặt phòng thành công',
      bookingId: newId,
      status: 'confirmed'
    });
  } catch (err) {
    console.error('Lỗi khi đặt phòng:', err);
    res.status(500).json({ error: 'Lỗi kỹ thuật khi tạo đơn đặt phòng' });
  }
};

// Admin List toàn bộ Bookings hoặc User coi lịch sử
exports.getBookings = async (req, res) => {
  try {
    const userId = req.query.userId;
    const pool = await sql.connect();
    
    let query = 'SELECT b.*, r.name as roomName FROM Bookings b LEFT JOIN Rooms r ON b.roomId = r.id';
    let request = pool.request();

    if (userId) {
      query += ' WHERE b.userId = @userId';
      request.input('userId', sql.VarChar, userId);
    }
    
    query += ' ORDER BY b.createdAt DESC';

    const result = await request.query(query);
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error('Lỗi tải danh sách bookings:', err);
    res.status(500).json({ error: 'Không thể tải phòng' });
  }
};
