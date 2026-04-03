# Phong Luxury Hotel - Booking Website

Một website đặt phòng khách sạn 5 sao hiện đại được xây dựng với **ReactJS**, **Tailwind CSS**, và các công nghệ tiên tiến.

## 🏢 Tính Năng Chính

✅ **Tìm kiếm và lọc phòng** - Tìm phòng theo ngày, giá, loại giường, tiện ích  
✅ **Chi tiết phòng chi tiết** - Gallery hình ảnh, mô tả, tiện ích, lịch khả dụng  
✅ **Hệ thống đặt phòng** - Quy trình đặt phòng 3 bước với xác nhận email  
✅ **Quản lý tài khoản** - Đăng ký, đăng nhập, dashboard khách hàng  
✅ **Xác nhận đặt phòng** - In/lưu lại hóa đơn đặt phòng  
✅ **Giao diện responsive** - Tương thích tất cả thiết bị (mobile, tablet, desktop)  

## 🎨 Màu Sắc & Giao Diện

**Bảng màu chuyên nghiệp:**
- **Primary**: `#0f172a` (Xanh than đậm - Sang trọng, tin cậy)
- **Secondary**: `#e2b875` (Vàng gold - Dịch vụ cao cấp)
- **Accent**: `#22c55e` (Xanh lá - Trạng thái "Phòng trống")

## 📦 Công Nghệ Sử Dụng

**Frontend:**
- ⚛️ **React 19** - UI Framework
- 🎨 **Tailwind CSS 3** - Styling
- 📱 **React Router v6** - Navigation
- ✨ **Framer Motion** - Animations
- 📅 **date-fns** - Date handling
- 🎯 **Lucide React** - Icons

**State Management:**
- 🔄 **Context API** - Booking & Auth state

## 🗂️ Cấu Trúc Dự Án

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.js          # Navigation header
│   │   └── Footer.js          # Footer
│   ├── common/
│   │   ├── RoomCard.js        # Room card component
│   │   ├── SearchBar.js       # Search form
│   │   └── Filter.js          # Sidebar filters
├── pages/
│   ├── HomePage.js            # Trang chủ
│   ├── RoomListPage.js        # Danh sách phòng
│   ├── RoomDetailPage.js      # Chi tiết phòng
│   ├── BookingPage.js         # Form đặt phòng (3 steps)
│   ├── BookingConfirmationPage.js  # Xác nhận thành công
│   ├── DashboardPage.js       # Quản lý tài khoản
│   ├── LoginPage.js           # Đăng nhập
│   └── RegisterPage.js        # Đăng ký
├── context/
│   ├── BookingContext.js      # Booking state management
│   └── AuthContext.js         # Authentication state
├── hooks/
│   └── useBooking.js          # Custom hooks
├── utils/
│   └── dateUtils.js           # Date calculations & validations
├── data/
│   └── mock.js                # Mock data (rooms, amenities, services)
├── App.js                     # Main app component
├── index.js                   # Entry point
├── index.css                  # Global styles
└── tailwind.config.js         # Tailwind configuration
```

## 🚀 Cài Đặt và Chạy

### 1. Cài Đặt Dependencies

```bash
npm install
```

### 2. Chạy Development Server

```bash
npm start
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

### 3. Build Production

```bash
npm run build
```

## 📄 Cấu Trúc Trang (Sitemap)

### 1. **Header (Sticky)**
- Logo Phong Luxury Hotel
- Menu navigation
- Nút "Đặt Ngay"
- User area / Login buttons

### 2. **Homepage**
- Hero Section + Search bar
- Featured Rooms (Carousel)
- Services & Amenities
- Testimonials
- CTA Section

### 3. **Room List Page**
- Sidebar filters
  - Khoảng giá
  - Loại giường
  - Tiện ích
- Room grid
- Sort options

### 4. **Room Detail Page**
- Image gallery
- Room info & features
- Amenities list
- Booking widget
- Price calculator

### 5. **Booking Page (3 Steps)**
- Step 1: Thông tin khách hàng
- Step 2: Yêu cầu đặc biệt
- Step 3: Phương thức thanh toán

### 6. **Booking Confirmation**
- Mã đơn đặt
- Chi tiết đặt phòng
- Hóa đơn
- In / Lưu lại

### 7. **Dashboard**
- Thông tin cá nhân
- Lịch sử đặt phòng
- Trạng thái đơn

### 8. **Auth Pages**
- Login page
- Register page

## 🔐 Xác Thực & Phân Quyền

**Login Credentials (Demo):**
```
Email: demo@example.com
Password: password123
```

**Protected Routes:**
- `/dashboard` - Yêu cầu authentication

## 📱 Responsive Design

Website được tối ưu hóa cho:
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)

## ⚙️ Context API States

### BookingContext
```javascript
{
  bookings: [],           // Danh sách đặt phòng
  currentBooking: null,   // Đặt phòng hiện tại
  searchFilters: {},      // Bộ lọc tìm kiếm
  updateSearchFilters,    // Function
  startBooking,           // Function
  confirmBooking,         // Function
  cancelBooking,          // Function
}
```

### AuthContext
```javascript
{
  user: null,             // User object
  isLoading: false,       // Loading state
  isAuthenticated: false, // Auth status
  login,                  // Function
  logout,                 // Function
  register,               // Function
  updateProfile,          // Function
}
```

## 🛠️ Tiện Ích & Hook

### useBooking()
```javascript
const { bookings, currentBooking, updateSearchFilters } = useBooking();
```

### useAuth()
```javascript
const { user, isAuthenticated, login, logout } = useAuth();
```

## 📊 Mock Data

**Rooms:** 5 loại phòng (Standard, Deluxe, Family, Suite, Presidential)  
**Amenities:** 15 tiện ích khác nhau  
**Services:** 6 dịch vụ chính  
**Testimonials:** 3 đánh giá từ khách hàng  

## 🎯 Validation Rules

### Email Validation
- Format: `email@example.com`

### Phone Validation
- Format: `+84901234567` hoặc `0901234567`
- Từ 9-10 chữ số

### ID Number Validation
- Tối thiểu 9 ký tự

### Date Validation
- Không cho phép chọn ngày quá khứ
- Ngày đi phải sau ngày đến

## 🔄 Booking Flow

1. User chọn ngày check-in / check-out
2. Xem danh sách phòng khả dụng
3. Xem chi tiết phòng
4. Nhấn "Đặt Phòng Này"
5. Điền thông tin khách hàng
6. Chọn yêu cầu đặc biệt
7. Chọn phương thức thanh toán
8. Xác nhận đặt phòng
9. Nhận email xác nhận

## 🌐 API Integration Points

Những endpoint cần có backend:
- `POST /api/bookings` - Tạo đặt phòng
- `GET /api/bookings` - Lấy danh sách đặt phòng
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký
- `POST /api/email/send-confirmation` - Gửi email xác nhận

## 📞 Liên Hệ & Hỗ Trợ

**Info khách sạn (hard-coded):**
- Điện thoại: +84 (0) 123 456 789
- Email: info@phong.hotel
- Địa chỉ: 123 Đường Luxury, Thành phố, 10000

## 📝 License

MIT License © 2024 Phong Luxury Hotel

## 👨‍💻 Development Notes

**Branch naming:**
- `feature/` - New features
- `bugfix/` - Bug fixes

**Commit messages:**
- ✨ `feat:` - New feature
- 🐛 `fix:` - Bug fix
- 📝 `docs:` - Documentation
- 🎨 `style:` - Styling
- ♻️ `refactor:` - Code refactoring

---

**Happy Coding! 🚀**
