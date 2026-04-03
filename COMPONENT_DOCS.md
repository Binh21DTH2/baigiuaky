# 📚 Component Documentation - Phong Luxury Hotel

## Layout Components

### Header.js

**Path:** `src/components/layout/Header.js`

**Features:**
- Sticky header with navigation
- Logo + branding
- Responsive menu (mobile hamburger menu)
- User area with login/register buttons
- "Đặt Ngay" (Book Now) button
- Logout functionality

**Props:** None (uses Context)

**States:**
- `isMenuOpen` - Mobile menu visibility

**Example Usage:**
```jsx
<Header />
```

**Dependencies:**
- `react-router-dom` - Navigation
- `lucide-react` - Icons
- `useAuth()` hook - User state

---

### Footer.js

**Path:** `src/components/layout/Footer.js`

**Features:**
- 4-column layout footer
- Company info
- Quick links
- Services list
- Contact information
- Social media links
- Copyright

**Props:** None

**Example Usage:**
```jsx
<Footer />
```

---

## Common Components

### RoomCard.js

**Path:** `src/components/common/RoomCard.js`

**Features:**
- Room image gallery with carousel
- Availability status badge
- Price display
- Room features (area, bed type, guests)
- Image indicators
- Smooth animations

**Props:**
```javascript
{
  room: {
    id: string,
    name: string,
    price: number,
    area: number,
    bedType: string,
    maxGuests: number,
    image: string,
    images: string[],
    description: string,
    // ... more fields
  },
  isAvailable: boolean          // Optional, default: true
}
```

**Example Usage:**
```jsx
<RoomCard 
  room={room} 
  isAvailable={true} 
/>
```

**State:**
- `isHovered` - Hover state
- `currentImageIndex` - Active image in carousel

---

### SearchBar.js

**Path:** `src/components/common/SearchBar.js`

**Features:**
- Date range picker (check-in, check-out)
- Guest count selector
- Search submit button
- Form validation

**Props:** None (uses Context)

**Example Usage:**
```jsx
<SearchBar />
```

**Form Fields:**
- `checkInDate` - Date input
- `checkOutDate` - Date input
- `guests` - Select (1-6 guests)

**Events:**
- Updates `searchFilters` in BookingContext
- Navigates to room list page

---

### Filter.js

**Path:** `src/components/common/Filter.js`

**Features:**
- Price range slider
- Bed type checkboxes
- Amenities checkboxes
- Expandable sections
- Reset filters button
- Smooth animations

**Props:**
```javascript
{
  onFilter: (filters) => void,    // Callback when filters change
  initialFilters: {               // Optional
    priceRange: [min, max],
    bedType: string[],
    amenities: string[]
  }
}
```

**Example Usage:**
```jsx
const [filters, setFilters] = useState({});

<Filter 
  onFilter={setFilters}
  initialFilters={filters}
/>
```

**State:**
- `filters` - Current filter values
- `expandedSections` - Which sections are open

---

## Page Components

### HomePage.js

**Path:** `src/pages/HomePage.js`

**Sections:**
1. Hero section with SearchBar
2. Featured rooms carousel
3. Services & amenities grid
4. Testimonials section
5. CTA (Call to Action) section

**Example Usage:**
```jsx
<HomePage />
```

**Child Components:**
- `<SearchBar />`
- `<RoomCard />` (multiple)
- Service cards
- Testimonial cards

---

### RoomListPage.js

**Path:** `src/pages/RoomListPage.js`

**Features:**
- Sidebar filter system
- Room grid with responsive layout
- Sort options (price, newest, etc.)
- Availability checking
- Results counter

**Example Usage:**
```jsx
<RoomListPage />
```

**State:**
- `filters` - Current filters
- `sortBy` - Sort preference

**Child Components:**
- `<Filter />`
- `<RoomCard />` (multiple)

---

### RoomDetailPage.js

**Path:** `src/pages/RoomDetailPage.js`

**Features:**
- Large image gallery with carousel
- Room info (area, beds, guests)
- Description & features
- Amenities list
- Price calculator
- Booking widget
- Image indicators

**Route Params:**
```javascript
{ roomId: string }
```

**Example Usage:**
```jsx
<Route path="/rooms/:roomId" element={<RoomDetailPage />} />
```

**State:**
- `currentImageIndex` - Active image

**Child Components:**
- Image carousel
- Price calculator
- Booking widget

---

### BookingPage.js

**Path:** `src/pages/BookingPage.js`

**Features:**
- 3-step booking process
  1. Guest information
  2. Special requests
  3. Payment method
- Form validation
- Order summary sidebar
- Progress indicators

**Example Usage:**
```jsx
<BookingPage />
```

**State:**
- `currentStep` - Which step (1, 2, or 3)
- `formData` - Form inputs
- `errors` - Validation errors

**Validations:**
- Email format
- Phone number format
- ID number length
- Required fields

---

### BookingConfirmationPage.js

**Path:** `src/pages/BookingConfirmationPage.js`

**Features:**
- Success confirmation message
- Booking details display
- Guest information summary
- Payment details
- Print/Save option
- Next steps guidance
- Contact information

**Route Params:**
```javascript
{ bookingId: string }
```

**Example Usage:**
```jsx
<Route 
  path="/booking-confirmation/:bookingId" 
  element={<BookingConfirmationPage />} 
/>
```

---

### DashboardPage.js

**Path:** `src/pages/DashboardPage.js`

**Features:**
- User profile card
- Booking statistics
- Bookings table/list
- Status badges
- Logout button
- Responsive table

**Protected Route:** Yes (requires authentication)

**Example Usage:**
```jsx
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

**State:**
- User from AuthContext
- Bookings from BookingContext

---

### LoginPage.js

**Path:** `src/pages/LoginPage.js`

**Features:**
- Email & password form
- Remember me checkbox
- Forgot password link
- Demo account option
- Loading state
- Error messages

**Example Usage:**
```jsx
<Route path="/login" element={<LoginPage />} />
```

**Form Fields:**
- `email` - Email input with validation
- `password` - Password input

---

### RegisterPage.js

**Path:** `src/pages/RegisterPage.js`

**Features:**
- Name, email, password form
- Confirm password field
- Terms & conditions checkbox
- Error messages
- Loading state
- Link to login

**Example Usage:**
```jsx
<Route path="/register" element={<RegisterPage />} />
```

**Form Fields:**
- `name` - Full name
- `email` - Email
- `password` - Password
- `confirmPassword` - Confirm password

---

## Context Components

### BookingContext.js

**Path:** `src/context/BookingContext.js`

**States:**
```javascript
{
  bookings: [],           // All bookings
  currentBooking: null,   // Current booking
  searchFilters: {        // Search filters
    checkInDate,
    checkOutDate,
    guests,
    roomType,
    priceRange,
    amenities
  }
}
```

**Methods:**
```javascript
updateSearchFilters(filters)    // Update search
startBooking(bookingData)       // Start new booking
confirmBooking(bookingData)     // Confirm booking
cancelBooking(bookingId)        // Cancel booking
getBookingById(bookingId)       // Get single booking
getUserBookings(userId)         // Get user's bookings
```

**Provider Usage:**
```jsx
<BookingProvider>
  <App />
</BookingProvider>
```

**Consumer Usage:**
```jsx
const { bookings, updateSearchFilters } = useBooking();
```

---

### AuthContext.js

**Path:** `src/context/AuthContext.js`

**States:**
```javascript
{
  user: null,            // Current user
  isLoading: false,      // Loading state
  isAuthenticated: false,// Auth status
  error: null            // Error message
}
```

**Methods:**
```javascript
login(email, password)              // Login
logout()                            // Logout
register(email, password, name)     // Register
updateProfile(profileData)          // Update user
initializeUser()                    // Load from storage
```

**Provider Usage:**
```jsx
<AuthProvider>
  <App />
</AuthProvider>
```

**Consumer Usage:**
```jsx
const { user, login, logout } = useAuth();
```

---

## Custom Hooks

### useBooking()

**Path:** `src/hooks/useBooking.js`

**Returns:**
```javascript
{
  bookings: array,
  currentBooking: object,
  searchFilters: object,
  updateSearchFilters: function,
  startBooking: function,
  confirmBooking: function,
  cancelBooking: function,
  getBookingById: function,
  getUserBookings: function
}
```

**Usage:**
```jsx
const { bookings, confirmBooking } = useBooking();
```

---

### useAuth()

**Path:** `src/hooks/useBooking.js`

**Returns:**
```javascript
{
  user: object or null,
  isLoading: boolean,
  error: string or null,
  login: function,
  logout: function,
  register: function,
  updateProfile: function,
  initializeUser: function,
  isAuthenticated: boolean
}
```

**Usage:**
```jsx
const { user, login, isAuthenticated } = useAuth();
```

---

## Utility Functions

### Date Utils

**Path:** `src/utils/dateUtils.js`

**Functions:**
```javascript
formatDate(date, format)              // Format date
formatDateLong(date)                  // Long format
calculateNights(checkIn, checkOut)    // Nights count
calculateTotalPrice(pricePerNight, nights)  // Total
formatCurrency(amount)                // Format VND
validateEmail(email)                  // Email validation
validatePhoneNumber(phone)            // Phone validation
validateIdNumber(idNumber)            // ID validation
isDateInPast(date)                    // Past date check
isCheckOutBeforeCheckIn(checkIn, checkOut)  // Date check
getAvailableRooms(rooms, checkIn, checkOut, bookings)
getMonthDaysStatus(year, month, bookings, roomId)
```

---

## Example Component Tree

```
<App>
  └── <Router>
      └── <AuthProvider>
          └── <BookingProvider>
              ├── <Header />
              ├── <Routes>
              │   ├── <HomePage>
              │   │   ├── <SearchBar />
              │   │   ├── <RoomCard /> (multiple)
              │   │   └── ...
              │   ├── <RoomListPage>
              │   │   ├── <Filter />
              │   │   └── <RoomCard /> (multiple)
              │   ├── <RoomDetailPage />
              │   ├── <BookingPage />
              │   ├── <BookingConfirmationPage />
              │   ├── <DashboardPage />
              │   ├── <LoginPage />
              │   └── <RegisterPage />
              └── <Footer />
```

---

## Props Drilling Prevention

All global state is managed through Context API:
- **BookingContext** - Booking operations
- **AuthContext** - User authentication

This prevents deep props drilling.

---

## Performance Optimizations

- ✅ `useCallback` for event handlers
- ✅ `motion` for smooth animations
- ✅ Lazy loading for images
- ✅ Responsive images
- ✅ Component memoization (when needed)

---

**Happy Component Building! 🎨**
