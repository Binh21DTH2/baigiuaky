# 💾 Local Storage Documentation

## Mục đích
Lưu trữ dữ liệu người dùng trên trình duyệt để khi tắt/mở lại trang web, dữ liệu vẫn được giữ lại.

---

## 📋 Các Keys được lưu:

### 1. **searchFilters** 🔍
- **Vị trí:** SearchBar component
- **Dữ liệu:**
  ```javascript
  {
    checkInDate: "2026-03-29",
    checkOutDate: "2026-03-31",
    guests: 2
  }
  ```
- **Mục đích:** Giữ lại tìm kiếm phòng khi người dùng quay lại

---

### 3. **roomListFilters** 🏨
- **Vị trí:** RoomListPage component
- **Dữ liệu:**
  ```javascript
  {
    priceRange: [0, 5000000],
    bedType: ["King Size", "Double"],
    amenities: ["wifi", "tv", "ac"]
  }
  ```
- **Mục đích:** Lưu filter người dùng đã chọn

---

### 4. **roomListSortBy** 📊
- **Vị trí:** RoomListPage component
- **Dữ liệu:** `"featured"` hoặc `"price-low"` hoặc `"price-high"` hoặc `"latest"`
- **Mục đích:** Lưu cách sắp xếp phòng mà người dùng chọn

---

## 🚀 Cách sử dụng `useLocalStorage` Hook:

### Import
```javascript
import { useLocalStorage } from '../hooks/useLocalStorage';
```

### Sử dụng
```javascript
const [searchFilters, setSearchFilters] = useLocalStorage('searchFilters', {
  checkInDate: '',
  checkOutDate: '',
  guests: 1,
});

// Đọc dữ liệu
console.log(searchFilters); // {checkInDate: '...', ...}

// Ghi dữ liệu
setSearchFilters({
  checkInDate: '2026-03-29',
  checkOutDate: '2026-03-31',
  guests: 2
});
```

---

## 🔄 Chu kỳ lưu dữ liệu:

```
Người dùng nhập dữ liệu
    ↓
Gọi handleInputChange()
    ↓
setSavedData(newData)
    ↓
Lưu vào localStorage
    ↓
Refresh trang / Đóng tab → Dữ liệu vẫn còn!
```

---

## 🧹 Clear localStorage (nếu cần):

Mở **Console (F12)** gõ:
```javascript
// Xóa một key cụ thể
localStorage.removeItem('searchFilters');

// Xóa tất cả
localStorage.clear();

// Xem tất cả
console.log(localStorage);
```

---

## 📱 Features được lưu:

| Feature | Key | Status |
|---------|-----|--------|
| Search Filters | `searchFilters` | ✅ |
| Booking Form | `bookingFormData` | ✅ |
| Room List Filters | `roomListFilters` | ✅ |
| Room List Sort | `roomListSortBy` | ✅ |
| User Profile | (Để add) | 🔄 |
| Cart/Wishlist | (Để add) | 🔄 |

---

## ⚠️ Note:

- **localStorage** lưu dữ liệu cục bộ trên trình duyệt (mỗi trình duyệt riêng biệt)
- Nếu xóa cache trình duyệt → Dữ liệu bị mất
- Để lưu vĩnh viễn → Cần lưu vào **Database** thông qua Backend API

---

**Hiện tại đã setup localStorage. Tiếp theo sẽ thêm Database persistence!** 🚀
