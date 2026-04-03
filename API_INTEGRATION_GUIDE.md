# 🔌 API Integration Guide - Phong Luxury Hotel

## 📡 Backend Integration Points

Dưới đây là các endpoint cần có backend để hoàn chỉnh hệ thống:

## 🔐 Authentication APIs

### 1. Register (Đăng Ký)

**Endpoint:** `POST /api/auth/register`

**Request:**
```javascript
{
  name: string,        // Họ tên
  email: string,       // Email
  password: string,    // Mật khẩu (min 6 chars)
  phone?: string       // SĐT (optional)
}
```

**Response:** (200)
```javascript
{
  id: string,
  name: string,
  email: string,
  phone?: string,
  avatar: string,
  token: string,       // JWT token
  createdAt: datetime
}
```

**Error:** (400/409)
```javascript
{
  error: "Email already exists" | "Invalid email" | "Password too short"
}
```

### 2. Login (Đăng Nhập)

**Endpoint:** `POST /api/auth/login`

**Request:**
```javascript
{
  email: string,
  password: string
}
```

**Response:** (200)
```javascript
{
  id: string,
  name: string,
  email: string,
  phone?: string,
  avatar: string,
  token: string,       // JWT token
  expiresIn: number    // 7 days in ms
}
```

**Error:** (401)
```javascript
{
  error: "Invalid credentials"
}
```

### 3. Get Current User

**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** (200)
```javascript
{
  id: string,
  name: string,
  email: string,
  phone?: string,
  avatar: string,
  idNumber?: string,
  createdAt: datetime
}
```

### 4. Update Profile

**Endpoint:** `PUT /api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```javascript
{
  name?: string,
  phone?: string,
  idNumber?: string
}
```

**Response:** (200)
```javascript
{ message: "Profile updated successfully" }
```

## 🏨 Room APIs

### 1. Get All Rooms

**Endpoint:** `GET /api/rooms`

**Query Parameters:**
```
?checkInDate=2024-01-15
?checkOutDate=2024-01-20
?minPrice=0
?maxPrice=5000000
?amenities=wifi,pool
?bedType=double
?sort=price      // price, rating, newest
?page=1
?limit=12
```

**Response:** (200)
```javascript
{
  data: [
    {
      id: string,
      name: string,
      category: string,
      price: number,
      area: number,
      bedType: string,
      maxGuests: number,
      image: string,
      images: string[],
      description: string,
      amenities: string[],
      features: string[],
      rating: number,
      reviews: number,
      available: boolean,
      createdAt: datetime
    }
  ],
  total: number,
  pages: number,
  currentPage: number
}
```

### 2. Get Room by ID

**Endpoint:** `GET /api/rooms/:roomId`

**Response:** (200)
```javascript
{
  id: string,
  name: string,
  category: string,
  price: number,
  area: number,
  bedType: string,
  maxGuests: number,
  image: string,
  images: string[],
  description: string,
  amenities: [
    { id: string, name: string, icon: string }
  ],
  features: string[],
  checkInTime: string,
  checkOutTime: string,
  rating: number,
  reviews: [
    {
      userId: string,
      rating: number,
      text: string,
      createdAt: datetime
    }
  ]
}
```

### 3. Check Room Availability

**Endpoint:** `POST /api/rooms/availability`

**Request:**
```javascript
{
  roomIds: string[],       // Array of room IDs
  checkInDate: string,     // YYYY-MM-DD
  checkOutDate: string,    // YYYY-MM-DD
  guests: number
}
```

**Response:** (200)
```javascript
{
  roomId-1: { available: true, availableQuantity: 2 },
  roomId-2: { available: false, availableQuantity: 0 }
}
```

## 📅 Booking APIs

### 1. Create Booking

**Endpoint:** `POST /api/bookings`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```javascript
{
  roomId: string,
  checkInDate: string,          // YYYY-MM-DD
  checkOutDate: string,         // YYYY-MM-DD
  guests: number,
  guestInfo: {
    fullName: string,
    email: string,
    phone: string,
    idNumber: string,
    idType: string               // cccd | passport
  },
  specialRequests?: string,
  paymentMethod: string,        // cod | card | vnpay
  notes?: string
}
```

**Response:** (201)
```javascript
{
  id: string,                   // Booking ID
  roomId: string,
  userId: string,
  checkInDate: string,
  checkOutDate: string,
  nights: number,
  roomPrice: number,
  totalPrice: number,
  guestInfo: {
    fullName: string,
    email: string,
    phone: string
  },
  status: string,               // pending | confirmed | checked-in | cancelled
  paymentMethod: string,
  paymentStatus: string,        // unpaid | paid | refunded
  createdAt: datetime,
  confirmationCode: string      // Mã xác nhận
}
```

### 2. Get User Bookings

**Endpoint:** `GET /api/bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
```
?status=pending|confirmed|cancelled
?sort=newest
?page=1
```

**Response:** (200)
```javascript
{
  data: [booking...],
  total: number,
  pages: number
}
```

### 3. Get Booking by ID

**Endpoint:** `GET /api/bookings/:bookingId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** (200)
```javascript
{
  id: string,
  roomId: string,
  roomName: string,
  checkInDate: string,
  checkOutDate: string,
  nights: number,
  roomPrice: number,
  totalPrice: number,
  guestInfo: {...},
  status: string,
  paymentStatus: string,
  createdAt: datetime
}
```

### 4. Cancel Booking

**Endpoint:** `DELETE /api/bookings/:bookingId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** (200)
```javascript
{
  message: "Booking cancelled successfully"
}
```

### 5. Update Booking Status (Admin)

**Endpoint:** `PATCH /api/bookings/:bookingId/status`

**Headers:**
```
Authorization: Bearer <adminToken>
```

**Request:**
```javascript
{
  status: string     // confirmed | checked-in
}
```

## 💳 Payment APIs

### 1. Process Payment (COD - Cash on Delivery)

**Endpoint:** `POST /api/payments/cod`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```javascript
{
  bookingId: string,
  amount: number
}
```

**Response:** (200)
```javascript
{
  bookingId: string,
  status: "pending",          // Chờ tại quầy
  message: "Payment will be collected at check-in"
}
```

### 2. Process Payment (Credit Card)

**Endpoint:** `POST /api/payments/card`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```javascript
{
  bookingId: string,
  amount: number,
  cardToken: string           // Stripe token
}
```

**Response:** (200)
```javascript
{
  bookingId: string,
  transactionId: string,
  status: "completed",
  amount: number,
  paidAt: datetime
}
```

### 3. Process Payment (VNPay)

**Endpoint:** `POST /api/payments/vnpay`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```javascript
{
  bookingId: string,
  amount: number
}
```

**Response:** (200)
```javascript
{
  paymentUrl: string,         // URL redirect tới VNPay
  bookingId: string
}
```

## 📧 Email APIs

### 1. Send Confirmation Email

**Endpoint:** `POST /api/email/send-confirmation`

**Internal Use Only**

**Request:**
```javascript
{
  bookingId: string,
  email: string,
  guestName: string,
  roomName: string,
  checkInDate: string,
  checkOutDate: string
}
```

**Response:** (200)
```javascript
{
  message: "Email sent successfully"
}
```

## 🔧 Implementation Example (Frontend)

### Using Fetch API

```javascript
// src/services/api.js

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Auth Service
export const authAPI = {
  register: (data) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  login: (data) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  getCurrentUser: (token) =>
    fetch(`${BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),
};

// Room Service
export const roomAPI = {
  getAll: (filters) => {
    const params = new URLSearchParams(filters);
    return fetch(`${BASE_URL}/rooms?${params}`).then(r => r.json());
  },

  getById: (roomId) =>
    fetch(`${BASE_URL}/rooms/${roomId}`).then(r => r.json()),

  checkAvailability: (data, token) =>
    fetch(`${BASE_URL}/rooms/availability`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }).then(r => r.json()),
};

// Booking Service
export const bookingAPI = {
  create: (data, token) =>
    fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  getAll: (token) =>
    fetch(`${BASE_URL}/bookings`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),

  getById: (bookingId, token) =>
    fetch(`${BASE_URL}/bookings/${bookingId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.json()),
};
```

### Using in Component

```javascript
import { useState, useEffect } from 'react';
import { roomAPI } from '../services/api';

function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    roomAPI
      .getAll({ page: 1, limit: 12 })
      .then(data => setRooms(data.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {rooms.map(room => (
        <div key={room.id}>{room.name}</div>
      ))}
    </div>
  );
}
```

## 🔒 Security Notes

✅ **Do:**
- Lưu JWT token trong localStorage / sessionStorage
- Gửi token trong Authorization header
- Validate input trước khi gửi
- Check CORS headers

❌ **Don't:**
- Đừng expose API keys
- Đừng gửi password trong query params
- Đừng trust client-side validation
- Đừng store sensitive data in localStorage

## 📊 Expected Backend Stack

**Recommended:**
- **Language:** Node.js / Python / Java
- **Framework:** Express / Django / Spring
- **Database:** MongoDB / PostgreSQL
- **Cache:** Redis
- **Message Queue:** Rabbitmq / Kafka
- **File Storage:** AWS S3 / Cloudinary
- **Email Service:** SendGrid / AWS SES

## 🧪 Testing APIs with Postman

1. Tạo Postman collection
2. Set environment variable: `{{BASE_URL}}`
3. Test mỗi endpoint
4. Save request untuk reuse

**Example:**
```
POST {{BASE_URL}}/auth/login
Content-Type: application/json

{
  "email": "demo@example.com",
  "password": "password123"
}
```

---

**Ready to integrate backend? Start with Authentication API!** 🚀
