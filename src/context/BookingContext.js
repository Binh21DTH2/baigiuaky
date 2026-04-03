import React, { createContext, useState, useCallback, useContext, useEffect } from 'react';
import { AuthContext } from './AuthContext';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [searchFilters, setSearchFilters] = useState({
    checkInDate: null,
    checkOutDate: null,
    guests: 1,
    roomType: 'all',
    priceRange: [0, 5000000],
    amenities: [],
  });

  const fetchUserBookings = useCallback(async () => {
    if (!user) {
      setBookings([]);
      return;
    }
    try {
      // Nếu role là 'admin' thì fetch hết, còn lại fetch theo userId
      const url = user.role === 'admin' 
        ? 'http://localhost:5000/api/bookings'
        : `http://localhost:5000/api/bookings?userId=${user.id}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (err) {
      console.error('Lỗi lấy lịch sử đặt phòng:', err);
    }
  }, [user]);

  useEffect(() => {
    fetchUserBookings();
  }, [fetchUserBookings]);

  const updateSearchFilters = useCallback((filters) => {
    setSearchFilters(prev => ({
      ...prev,
      ...filters,
    }));
  }, []);

  const startBooking = useCallback((bookingData) => {
    setCurrentBooking(bookingData);
  }, []);

  const confirmBooking = useCallback(async (bookingData) => {
    if (!user) throw new Error('Yêu cầu đăng nhập để đặt phòng!');

    const payload = {
      userId: user.id,
      ...bookingData
    };

    const res = await fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || 'Đặt phòng thất bại');
    }

    const data = await res.json();
    await fetchUserBookings(); // Tải lại danh sách
    return data;
  }, [user, fetchUserBookings]);

  const getBookingById = useCallback((bookingId) => {
    return bookings.find(b => b.id === bookingId);
  }, [bookings]);

  const getUserBookings = useCallback((userId) => {
    return bookings.filter(b => b.userId === userId);
  }, [bookings]);

  const cancelBooking = useCallback(async (bookingId) => {
    // TODO: Viết API route cập nhật status = cancelled ở Backend.
    // Tạm thời chỉ thông báo Frontend.
    console.log("Tính năng hủy phòng đang cập nhật ở DB gốc đối với đơn", bookingId);
  }, []);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        currentBooking,
        searchFilters,
        updateSearchFilters,
        startBooking,
        confirmBooking,
        cancelBooking,
        getBookingById,
        getUserBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
