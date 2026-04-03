const { sql } = require('../config/db');

// Lấy danh sách tất cả các phòng
exports.getAllRooms = async (req, res) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request().query('SELECT * FROM Rooms ORDER BY createdAt DESC');
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error('Lỗi khi lấy danh sách phòng:', err);
    res.status(500).json({ error: 'Lỗi server khi lấy dữ liệu phòng' });
  }
};

// Lấy chi tiết 1 phòng cụ thể
exports.getRoomById = async (req, res) => {
  try {
    const roomId = req.params.id;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('id', sql.VarChar, roomId)
      .query('SELECT * FROM Rooms WHERE id = @id');
    
    if (result.recordset.length > 0) {
      res.status(200).json(result.recordset[0]);
    } else {
      res.status(404).json({ message: 'Không tìm thấy phòng!' });
    }
  } catch (err) {
    console.error('Lỗi khi lấy chi tiết phòng:', err);
    res.status(500).json({ error: 'Lỗi server khi tìm phòng' });
  }
};

// Thêm phòng mới (Admin)
exports.createRoom = async (req, res) => {
  try {
    const { id, name, category, price, area, bedType, maxGuests, image, description } = req.body;
    const pool = await sql.connect();

    await pool.request()
      .input('id', sql.VarChar, id)
      .input('name', sql.NVarChar, name)
      .input('category', sql.VarChar, category)
      .input('price', sql.Decimal, price)
      .input('area', sql.Int, area)
      .input('bedType', sql.NVarChar, bedType)
      .input('maxGuests', sql.Int, maxGuests)
      .input('image', sql.VarChar, image)
      .input('description', sql.NVarChar, description)
      .input('status', sql.VarChar, 'available')
      .query(`
        INSERT INTO Rooms (id, name, category, price, area, bedType, maxGuests, image, description, status)
        VALUES (@id, @name, @category, @price, @area, @bedType, @maxGuests, @image, @description, @status)
      `);
      
    res.status(201).json({ message: 'Thêm phòng thành công!', roomId: id });
  } catch (err) {
    console.error('Lỗi thêm phòng:', err);
    res.status(500).json({ error: 'Không thể thêm phòng' });
  }
};

// Sửa (Cập nhật) phòng
exports.updateRoom = async (req, res) => {
  try {
    const roomId = req.params.id;
    const { name, category, price, area, bedType, maxGuests, image, description } = req.body;
    const pool = await sql.connect();

    const result = await pool.request()
      .input('id', sql.VarChar, roomId)
      .input('name', sql.NVarChar, name)
      .input('category', sql.VarChar, category)
      .input('price', sql.Decimal, price)
      .input('area', sql.Int, area)
      .input('bedType', sql.NVarChar, bedType)
      .input('maxGuests', sql.Int, maxGuests)
      .input('image', sql.VarChar, image)
      .input('description', sql.NVarChar, description)
      .query(`
        UPDATE Rooms 
        SET name = @name, category = @category, price = @price, area = @area, 
            bedType = @bedType, maxGuests = @maxGuests, image = @image, 
            description = @description, updatedAt = GETDATE()
        WHERE id = @id
      `);
      
    if(result.rowsAffected[0] > 0) {
      res.status(200).json({ message: 'Cập nhật phòng thành công!' });
    } else {
      res.status(404).json({ message: 'Không tìm thấy phòng để cập nhật' });
    }
  } catch (err) {
    console.error('Lỗi khi cập nhật phòng:', err);
    res.status(500).json({ error: 'Cập nhật phòng thất bại' });
  }
};

// Xóa phòng
exports.deleteRoom = async (req, res) => {
  try {
    const roomId = req.params.id;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('id', sql.VarChar, roomId)
      .query('DELETE FROM Rooms WHERE id = @id');
      
    if(result.rowsAffected[0] > 0) {
      res.status(200).json({ message: 'Đã xóa phòng thành công!' });
    } else {
      res.status(404).json({ message: 'Không tìm thấy phòng để xóa' });
    }
  } catch (err) {
    console.error('Lỗi khi xóa:', err);
    res.status(500).json({ error: 'Không thể xóa phòng, hãy chắc chắn phòng không có bất kỳ bookings nào.' });
  }
};
