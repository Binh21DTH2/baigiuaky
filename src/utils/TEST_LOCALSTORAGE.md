# 🧪 Hướng dẫn Test Local Storage

## ✅ Cách kiểm tra Local Storage hoạt động:

### **Cách 1: Sử dụng DevTools Chrome**

1. **Mở DevTools:** F12 hoặc Chuột phải → **Inspect**
2. **Chuyển sang Tab:** "Application" (hoặc "Storage")
3. **Left sidebar:** Chọn **Local Storage**
4. **Chọn domain:** `http://localhost:3000` 
5. **Xem dữ liệu:** Bạn sẽ thấy các keys:
   - `searchFilters`
   - `bookingFormData`
   - `roomListFilters`
   - `roomListSortBy`

---

### **Cách 2: Sử dụng Console**

Mở **Console** (Tab Console trong DevTools) và chạy lệnh:

```javascript
// Xem tất cả localStorage
console.log(localStorage);

// Xem một key cụ thể
console.log(localStorage.getItem('searchFilters'));
console.log(localStorage.getItem('bookingFormData'));
console.log(localStorage.getItem('roomListFilters'));
console.log(localStorage.getItem('roomListSortBy'));

// Parse JSON để xem dễ hơn
console.log(JSON.parse(localStorage.getItem('searchFilters')));
```

---

## 🧬 Test Scenarios:

### **Test 1: Search Filters Persistence** 🔍

1. **Truy cập:** `http://localhost:3000`
2. **Trên trang chủ:**
   - Nhập Check-in: **30-03-2026**
   - Nhập Check-out: **02-04-2026**
   - Chọn Guests: **3 khách**
   - Nhấn **Tìm Kiếm**
3. **Kiểm tra localStorage:**
   - F12 → Application → Local Storage
   - Xem `searchFilters` key → Phải chứa dữ liệu vừa nhập ✅
4. **Test persistence:**
   - Đóng tab / Tắt trình duyệt
   - Mở lại `http://localhost:3000`
   - Checks: Phải thấy dữ liệu trước đó! ✅

---

### **Test 2: Booking Form Persistence** 📝

1. **Vào trang booking:**
   - Chọn một phòng → Click **Đặt Phòng**
2. **Điền form:**
   - Họ tên: **Nguyễn Văn A**
   - Email: **nguyenava@example.com**
   - Số điện thoại: **0901234567**
   - CCCD: **123456789012**
   - Yêu cầu đặc biệt: **Cho phòng cao tầng**
   - Chọn thanh toán: **Thẻ tín dụng**
3. **Kiểm tra:**
   - DevTools → Xem `bookingFormData` key
   - Phải chứa tất cả dữ liệu ✅
4. **Test refresh:**
   - F5 (refresh trang)
   - Form vẫn giữ dữ liệu! ✅

---

### **Test 3: Room List Filters & Sort** 🏨

1. **Vào trang danh sách phòng:** `/rooms`
2. **Thay đổi filters:**
   - Giá: 1.000.000 - 3.000.000
   - Loại giường: King Size, Double
   - Tiện nghi: WiFi, TV
3. **Thay đổi sắp xếp:**
   - Chọn "Giá: Cao Đến Thấp"
4. **Kiểm tra:**
   - DevTools → Xem `roomListFilters` và `roomListSortBy`
   - Phải lưu các thay đổi ✅
5. **Test persistence:**
   - Quay lại trang chủ
   - Vào lại danh sách phòng
   - Filters & Sort vẫn được giữ! ✅

---

## 🔧 Debug Commands

Dán vào **Console** để kiểm tra/xóa dữ liệu:

```javascript
// === VIEW DATA ===
// Xem tất cả
Object.keys(localStorage).forEach(key => {
  console.log(`${key}:`, JSON.parse(localStorage.getItem(key)));
});

// === CLEAR DATA ===
// Xóa một key
localStorage.removeItem('searchFilters');
localStorage.removeItem('bookingFormData');
localStorage.removeItem('roomListFilters');
localStorage.removeItem('roomListSortBy');

// Xóa tất cả
localStorage.clear();

// === SET DATA ===
// Thêm dữ liệu test
localStorage.setItem('searchFilters', JSON.stringify({
  checkInDate: '2026-03-30',
  checkOutDate: '2026-04-02',
  guests: 3
}));
```

---

## 📊 Expected Output:

Khi kiểm tra DevTools, bạn sẽ thấy:

```
Key: searchFilters
Value: {"checkInDate":"2026-03-30","checkOutDate":"2026-04-02","guests":3}

Key: bookingFormData
Value: {"fullName":"Nguyễn Văn A","email":"nguyenava@example.com",...}

Key: roomListFilters
Value: {"priceRange":[1000000,3000000],"bedType":["King Size"],...}

Key: roomListSortBy
Value: "price-high"
```

---

## ⚠️ Troubleshooting:

### **Dữ liệu không lưu?**
1. Check DevTools Console → Xem có error không
2. Confirm browser hỗ trợ localStorage
3. Xóa cache trình duyệt (Ctrl+Shift+Delete)
4. Reload trang (F5 / Ctrl+R)

### **Dữ liệu bị mất?**
- Xóa cache → Dữ liệu mất
- Chuyển sang Private/Incognito Mode → Không lưu
- Xóa cookies/data → localStorage cũng mất

---

## 📱 Tips:

- **localStorage** lưu trên **device** của mỗi người dùng
- Mỗi trình duyệt có localStorage riêng
- iPhone Safari có giới hạn ~5MB
- Dữ liệu tồn tại cho đến khi bị xóa
- Để lưu vĩnh viễn + có backup → Cần **Database** 🗄️

---

**Bây giờ hãy test! Mọi hành động sẽ được lưu lại!** ✅
