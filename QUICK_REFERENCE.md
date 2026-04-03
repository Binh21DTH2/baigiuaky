# 🚀 Quick Reference Guide - Phong Luxury Hotel

## ⚡ Quick Start (30 seconds)

```bash
npm install          # Install dependencies
npm start           # Start development server
```

✅ Browser opens at `http://localhost:3000`

---

## 🎨 Color Reference

| Name | Hex | Usage |
|------|-----|-------|
| **Primary** | `#0f172a` | Backgrounds, text (dark theme) |
| **Secondary** | `#e2b875` | Buttons, links (gold accent) |
| **Accent** | `#22c55e` | Success/availability (green) |

**Usage Example:**
```jsx
<div className="bg-primary-900 text-white">Primary</div>
<button className="bg-secondary-600">Secondary</button>
<span className="text-accent-500">Available</span>
```

---

## 📂 Important File Locations

| Purpose | Location |
|---------|----------|
| Homepage | `src/pages/HomePage.js` |
| Room List | `src/pages/RoomListPage.js` |
| Room Details | `src/pages/RoomDetailPage.js` |
| Booking | `src/pages/BookingPage.js` |
| Header | `src/components/layout/Header.js` |
| Footer | `src/components/layout/Footer.js` |
| Context | `src/context/BookingContext.js` |
| Auth Context | `src/context/AuthContext.js` |
| Utils | `src/utils/dateUtils.js` |
| Mock Data | `src/data/mock.js` |
| Tailwind Config | `tailwind.config.js` |

---

## 🎯 Key Commands

```bash
# Development
npm start                 # Start dev server (auto-reload)
npm run build            # Build for production
npm test                 # Run tests
npm run eject            # Eject config (⚠️ irreversible)

# Cleaning
npm cache clean --force  # Clear npm cache
rm -rf node_modules      # Delete dependencies
npm install              # Reinstall
```

---

## 🔌 Main Routes

```
/ → Home
/rooms → Room List
/rooms/:roomId → Room Details
/booking → Booking Form (3 steps)
/booking-confirmation/:id → Confirmation
/dashboard → User Dashboard (protected)
/login → Login Page
/register → Register Page
```

---

## 🧠 State Management Quick Guide

### Access Booking State
```javascript
import { useBooking } from '../hooks/useBooking';

const MyComponent = () => {
  const { 
    bookings, 
    currentBooking, 
    updateSearchFilters,
    confirmBooking 
  } = useBooking();
  
  // Use state...
};
```

### Access Auth State
```javascript
import { useAuth } from '../hooks/useBooking';

const MyComponent = () => {
  const { 
    user, 
    isAuthenticated, 
    login, 
    logout 
  } = useAuth();
  
  // Use state...
};
```

---

## 📱 Responsive Classes

```jsx
{/* Mobile first approach */}

{/* Show on mobile, hide on md+ */}
<div className="md:hidden">Mobile only</div>

{/* Show on md+, hide on mobile */}
<div className="hidden md:block">Desktop only</div>

{/* Responsive grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 col on mobile, 2 on tablet, 3 on desktop */}
</div>

{/* Responsive text */}
<h1 className="text-2xl md:text-4xl lg:text-5xl">Title</h1>

{/* Responsive padding */}
<div className="p-4 md:p-8 lg:p-16">Content</div>
```

---

## 🎬 Animation Examples

### With Framer Motion
```jsx
import { motion } from 'framer-motion';

// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  Content
</motion.div>

// Slide from left
<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
>
  Content
</motion.div>

// Scale on hover
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

---

## ✔️ Form Validation

```javascript
import {
  validateEmail,
  validatePhoneNumber,
  validateIdNumber
} from '../utils/dateUtils';

// Email
validateEmail('user@example.com') // true

// Phone
validatePhoneNumber('0901234567') // true

// ID Number
validateIdNumber('012345678901')  // true
```

---

## 📅 Date Utilities

```javascript
import { formatDate, calculateNights, formatCurrency } from '../utils/dateUtils';

// Format date
formatDate(new Date(), 'dd/MM/yyyy')  // "29/03/2024"

// Calculate nights
calculateNights('2024-03-29', '2024-04-05')  // 7

// Format currency
formatCurrency(1500000)  // "1.500.000 ₫"

// Check date in past
isDateInPast(date)  // true/false
```

---

## 🔐 Demo Account

```
Email:    demo@example.com
Password: password123
```

This account is automatically available for testing authentication flows.

---

## 🛠️ Component Props Reference

### RoomCard
```jsx
<RoomCard 
  room={roomObject}      // Required
  isAvailable={true}     // Optional
/>
```

### Filter
```jsx
<Filter 
  onFilter={(filters) => console.log(filters)}
  initialFilters={{}}
/>
```

### SearchBar
```jsx
<SearchBar />  // No props needed
```

---

## 📊 Mock Data Available

**Rooms:** 5 types
- Standard, Deluxe, Family, Suite, Presidential

**Amenities:** 15 types
- WiFi, TV, A/C, Mini-bar, Safe, etc.

**Services:** 6 types
- Pool, Spa, Gym, Restaurant, etc.

**Testimonials:** 3 samples

Access via:
```javascript
import { rooms, amenities, services, testimonials } from '../data/mock';
```

---

## 🎨 Tailwind Utilities Reference

### Backgrounds
```jsx
className="bg-white"           // White
className="bg-primary-900"     // Dark blue
className="bg-secondary-600"   // Gold
className="bg-accent-500"      // Green
```

### Text
```jsx
className="text-white"
className="text-primary-900"
className="text-secondary-600"
className="text-gray-600"
```

### Shadows
```jsx
className="shadow-md"          // Medium shadow
className="shadow-lg"          // Large shadow
className="card-shadow"        // Custom card shadow
className="luxury-shadow"      // Custom luxury shadow
```

### Rounded Corners
```jsx
className="rounded"            // 0.25rem
className="rounded-lg"         // 0.5rem
className="rounded-xl"         // 0.75rem
className="rounded-full"       // 9999px (circle)
```

### Flex/Grid
```jsx
className="flex items-center justify-between"
className="grid grid-cols-1 md:grid-cols-2"
className="flex gap-4"
```

---

## 🐛 Common Errors & Fixes

| Error | Solution |
|-------|----------|
| Module not found | Check import path (case-sensitive) |
| Tailwind not working | `npm run build` then hard refresh |
| Context undefined | Wrap component with Provider |
| useAuth outside provider | Must be inside `<AuthProvider>` |
| Port 3000 in use | `PORT=3001 npm start` |
| npm install fails | `npm cache clean --force` |

---

## 📚 Documentation Files Quick Links

1. **PROJECT_DOCS.md** - Full project overview
2. **SETUP_GUIDE.md** - Installation & troubleshooting
3. **COMPONENT_DOCS.md** - Detailed component info
4. **API_INTEGRATION_GUIDE.md** - Backend endpoints
5. **FILES_CREATED_CHECKLIST.md** - All files list

---

## ✨ Pro Tips

### 1. Component Development
```javascript
// Always start with imports
import React, { useState } from 'react';
import { useBooking } from '../hooks/useBooking';
import { motion } from 'framer-motion';

// Use functional components
const MyComponent = () => {
  // Component code
};

export default MyComponent;
```

### 2. Styling Best Practices
```jsx
// Use Tailwind classes (not inline styles)
<div className="bg-white p-6 rounded-lg shadow-lg">
  {/* Bad: */}
  {/* <div style={{ backgroundColor: 'white' }}> */}
</div>
```

### 3. Performance
```jsx
// Use React.memo for expensive components
const MyComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});

// Use useCallback for handlers
const handler = useCallback(() => {
  // Handle...
}, [dependencies]);
```

### 4. File Organization
```
src/
├── components/         // Reusable UI
├── pages/             // Page-level components
├── context/           // Global state
├── hooks/             // Custom hooks
├── utils/             // Helper functions
├── data/              // Mock/static data
└── App.js             # Main component
```

---

## 🚀 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Test build locally: `npm install -g serve && serve -s build`
- [ ] Check console for errors
- [ ] Test all pages work
- [ ] Check responsive design
- [ ] Verify all links work
- [ ] Test on mobile
- [ ] Deploy to Vercel/Netlify/host

---

## 📞 Quick Help

**Homepage not loading?**
→ Check `src/pages/HomePage.js`

**Room list not filtering?**
→ Check `src/components/common/Filter.js`

**Booking not working?**
→ Check `src/context/BookingContext.js`

**Auth broken?**
→ Check `src/context/AuthContext.js`

**Styling issues?**
→ Check `tailwind.config.js` and `src/index.css`

---

## 🎯 Next Steps

After everything is running:

1. ✅ Explore all pages
2. ✅ Test all features
3. ✅ Make code modifications
4. ✅ Add backend integration
5. ✅ Deploy to production

---

**Speed:** Fast development with hot reload  
**Quality:** Professional design system  
**Developer Experience:** Clean, organized, documented  

🚀 **You're ready to code!**

---

**Questions?** Check the documentation files or review component code.

**Last Updated:** March 29, 2024
