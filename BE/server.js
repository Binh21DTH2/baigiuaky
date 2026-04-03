const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

// Import routes
const roomRoutes = require('./routes/roomRoutes');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Cho phép Frontend (React) gọi API từ domain khác
app.use(express.json()); // Parse JSON body
app.use(express.urlencoded({ extended: true }));

// Kết nối cơ sở dữ liệu
connectDB();

// Các routes
app.use('/api/rooms', roomRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

// Route mặc định kiểm tra server
app.get('/', (req, res) => {
  res.send('API Backend Quản lý khách sạn đang chạy!');
});

// Chạy server
app.listen(PORT, () => {
  console.log(`🚀 Server đang lắng nghe tại cổng http://localhost:${PORT}`);
});
