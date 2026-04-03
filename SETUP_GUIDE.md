# 🚀 Hướng Dẫn Cài Đặt và Chạy Phong Luxury Hotel

## 📋 Yêu Cầu Hệ Thống

- Node.js >= 16.0.0
- npm >= 8.0.0
- Browser hiện đại (Chrome, Firefox, Safari)

## ⚡ Quick Start

### Bước 1: Cài Đặt Dependencies

Mở terminal trong thư mục project và chạy:

```bash
npm install
```

Điều này sẽ cài đặt tất cả các package cần thiết:
- react & react-dom
- react-router-dom (routing)
- tailwindcss (styling)
- framer-motion (animations)
- date-fns (date handling)
- lucide-react (icons)
- postcss & autoprefixer

### Bước 2: Chạy Development Server

```bash
npm start
```

Server sẽ tự động mở tại [http://localhost:3000](http://localhost:3000)

**Features của development mode:**
- 🔄 Hot reload (tự động refresh khi code thay đổi)
- 🐛 Error boundaries hiển thị lỗi chi tiết
- 📊 Redux DevTools (nếu cần)

### Bước 3: Build Production

```bash
npm run build
```

Tạo thư mục `build/` optimized cho production.

## 🎨 Tailwind CSS Setup

Tailwind CSS đã được cấu hình sẵn:

### File cấu hình:
- `tailwind.config.js` - Custom theme (colors, spacing, etc.)
- `postcss.config.js` - PostCSS plugins
- `src/index.css` - Global styles + Tailwind directives

### Sử dụng Custom Colors:

```jsx
// Primary color
<div className="bg-primary-900 text-white">...</div>

// Secondary color (gold)
<div className="bg-secondary-600">...</div>

// Accent color (green)
<div className="bg-accent-500">...</div>
```

### Custom Utilities:

```jsx
// Text gradient
<h1 className="text-gradient">Fancy Text</h1>

// Glass effect
<div className="glass-effect">...</div>

// Luxury shadow
<div className="luxury-shadow">...</div>
```

## 📂 Cấu Trúc Thư Mục Sau Khi Setup

```
quanlyks/
├── node_modules/           # Dependencies
├── public/
│   ├── index.html         # HTML template
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.js
│   │   │   └── Footer.js
│   │   └── common/
│   │       ├── RoomCard.js
│   │       ├── SearchBar.js
│   │       └── Filter.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── RoomListPage.js
│   │   ├── RoomDetailPage.js
│   │   ├── BookingPage.js
│   │   ├── BookingConfirmationPage.js
│   │   ├── DashboardPage.js
│   │   ├── LoginPage.js
│   │   └── RegisterPage.js
│   ├── context/
│   │   ├── BookingContext.js
│   │   └── AuthContext.js
│   ├── hooks/
│   │   └── useBooking.js
│   ├── utils/
│   │   └── dateUtils.js
│   ├── data/
│   │   └── mock.js
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── App.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔑 Demo Login

Sừng dụng tài khoản demo này để test:

```
Email: demo@example.com
Password: password123
```

## 🧪 Testing Các Tính Năng

### 1. Tìm Kiếm Phòng
- [ ] Vào trang chủ
- [ ] Nhập ngày check-in, check-out
- [ ] Click "Tìm Kiếm"

### 2. Lọc Phòng
- [ ] Vào trang danh sách phòng
- [ ] Sử dụng sidebar filters
- [ ] Kéo thanh giá để chọn khoảng
- [ ] Check tiện ích mong muốn

### 3. Đặt Phòng
- [ ] Chọn phòng
- [ ] Click "Đặt Phòng Này"
- [ ] Điền thông tin
- [ ] Xem xác nhận

### 4. Quản Lý Tài Khoản
- [ ] Click "Đăng Ký" hoặc "Đăng Nhập"
- [ ] Tạo tài khoản mới hoặc dùng demo account
- [ ] Xem dashboard

## 🛠️ Lệnh Hữu Ích

### Development
```bash
npm start           # Chạy development server
npm run build       # Build production
npm test           # Chạy unit tests
npm run eject      # Eject cấu hình (⚠️ Không thể undo!)
```

### Debugging
```bash
# Chạy với debug mode
DEBUG=* npm start

# Xem dependencies
npm list

# Cập nhật dependencies
npm update

# Xóa cache
npm cache clean --force
```

## ⚠️ Troubleshooting

### Problem: `npm install` bị lỗi

**Solution:**
```bash
# Clear cache
npm cache clean --force

# Xóa node_modules và package-lock.json
rm -rf node_modules package-lock.json

# Cài lại
npm install
```

### Problem: Port 3000 đã được sử dụng

**Solution:**
```bash
# Chạy trên port khác
PORT=3001 npm start

# Hoặc tìm process trên port 3000 và kill nó
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### Problem: Module not found error

**Solution:**
- Kiểm tra tên file (case-sensitive)
- Kiểm tra import path
- Xóa cache: `npm cache clean && rm -rf node_modules`

### Problem: Tailwind CSS không hoạt động

**Solution:**
1. Kiểm tra `tailwind.config.js` content path
2. Rebuild: `npm run build`
3. Clear browser cache: Ctrl+Shift+Del (Chrome)

## 📦 Scripts trong package.json

```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code lên GitHub
2. Kết nối Vercel với repository
3. Vercel sẽ tự động build & deploy

### Deploy to Netlify

1. `npm run build`
2. Drag & drop thư mục `build/` vào Netlify
3. Hoặc kết nối GitHub repo

### Deploy to Traditional Hosting

1. `npm run build`
2. Upload thư mục `build/` lên server
3. Cấu hình `.htaccess` (cho Apache):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 📚 Tài Liệu Tham Khảo

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)
- [Framer Motion Docs](https://www.framer.com/motion)
- [date-fns Documentation](https://date-fns.org)

## 🎓 Learning Resources

**Các khái niệm cần biết:**
- ⚛️ React Hooks (useState, useContext, useCallback)
- 🔀 React Router (useNavigate, Link, Routes)
- 📦 Context API (createContext, useContext)
- 🎨 Tailwind CSS (utility classes, responsive design)
- ✨ CSS Animations (Framer Motion)

## 💡 Best Practices

✅ **Do:**
- Sử dụng functional components
- Tách logic vào custom hooks
- Sử dụng Context cho global state
- Component điểm có ít trách nhiệm
- Viết meaningful commit messages

❌ **Don't:**
- Không sử dụng inline styles
- Không lạm dụng state
- Không render nhiều components cùng lúc
- Không hard-code colors/values
- Không quên add PropTypes/TypeScript

## 🚨 Cảnh báo Quan Trọng

⚠️ **KHÔNG chạy** `npm eject` trừ khi bạn biết mình đang làm gì. Điều này không thể undo!

## ✨ Next Steps

1. ✅ Cài đặt dependencies
2. ✅ Chạy development server
3. ✅ Xem homepage
4. ✅ Test tất cả tính năng
5. 🔄 Modify code & hot reload
6. 🚀 Deploy khi ready

---

**Happy Coding! If you have issues, check the troubleshooting section above.** 🎉

**Last Updated:** March 2024
