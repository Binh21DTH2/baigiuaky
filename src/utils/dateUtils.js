import { differenceInDays, format, isValid, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';

export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(dateObj)) return '';
  return format(dateObj, formatStr, { locale: vi });
};

export const formatDateLong = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(dateObj)) return '';
  return format(dateObj, 'EEEE, dd MMMM yyyy', { locale: vi });
};

export const calculateNights = (checkInDate, checkOutDate) => {
  if (!checkInDate || !checkOutDate) return 0;
  const checkIn = typeof checkInDate === 'string' ? parseISO(checkInDate) : checkInDate;
  const checkOut = typeof checkOutDate === 'string' ? parseISO(checkOutDate) : checkOutDate;
  const nights = differenceInDays(checkOut, checkIn);
  return nights > 0 ? nights : 0;
};

export const calculateTotalPrice = (pricePerNight, nights) => {
  return pricePerNight * nights;
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^(\+84|0)?[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateIdNumber = (idNumber) => {
  return idNumber.length >= 9;
};

export const isDateInPast = (date) => {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return dateObj < today;
};

export const isCheckOutBeforeCheckIn = (checkInDate, checkOutDate) => {
  if (!checkInDate || !checkOutDate) return false;
  const checkIn = typeof checkInDate === 'string' ? parseISO(checkInDate) : checkInDate;
  const checkOut = typeof checkOutDate === 'string' ? parseISO(checkOutDate) : checkOutDate;
  return checkOut <= checkIn;
};

export const getAvailableRooms = (rooms, checkInDate, checkOutDate, bookings) => {
  return rooms.filter(room => {
    const hasConflict = bookings.some(booking => {
      if (booking.roomId !== room.id || booking.status === 'cancelled') {
        return false;
      }
      const bookingCheckIn = typeof booking.checkInDate === 'string' 
        ? parseISO(booking.checkInDate) 
        : booking.checkInDate;
      const bookingCheckOut = typeof booking.checkOutDate === 'string' 
        ? parseISO(booking.checkOutDate) 
        : booking.checkOutDate;
      
      const checkIn = typeof checkInDate === 'string' ? parseISO(checkInDate) : checkInDate;
      const checkOut = typeof checkOutDate === 'string' ? parseISO(checkOutDate) : checkOutDate;
      
      return !(checkOut <= bookingCheckIn || checkIn >= bookingCheckOut);
    });
    return !hasConflict;
  });
};

export const getMonthDaysStatus = (year, month, bookings, roomId) => {
  const days = {};
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days[day] = 'available'; // default
    
    bookings.forEach(booking => {
      if (booking.roomId === roomId && booking.status !== 'cancelled') {
        const checkIn = typeof booking.checkInDate === 'string' 
          ? parseISO(booking.checkInDate) 
          : booking.checkInDate;
        const checkOut = typeof booking.checkOutDate === 'string' 
          ? parseISO(booking.checkOutDate) 
          : booking.checkOutDate;
        
        if (date >= checkIn && date < checkOut) {
          days[day] = 'booked';
        }
      }
    });
  }
  
  return days;
};
