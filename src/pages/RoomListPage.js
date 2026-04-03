import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Filter from '../components/common/Filter';
import RoomCard from '../components/common/RoomCard';
import { useRooms } from '../hooks/useRooms';
import { useBooking } from '../hooks/useBooking';
import { useLocalStorage } from '../hooks/useLocalStorage';

const RoomListPage = () => {
  const { rooms, loading } = useRooms();
  const { searchFilters, bookings } = useBooking();
  
  // Lưu filters và sort preference vào localStorage
  const [savedFilters, setSavedFilters] = useLocalStorage('roomListFilters', {
    priceRange: [0, 5000000],
    bedType: [],
    amenities: [],
  });
  const [savedSortBy, setSavedSortBy] = useLocalStorage('roomListSortBy', 'featured');

  const [filters, setFilters] = useState(savedFilters);
  const [sortBy, setSortBy] = useState(savedSortBy);

  // Wrapper function để lưu filters vào localStorage khi thay đổi
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setSavedFilters(newFilters);
  };

  const filteredRooms = useMemo(() => {
    const getAvailableRooms = (checkIn, checkOut) => {
      if (!checkIn || !checkOut) return rooms;

      const bookedRooms = bookings
        .filter(b => b.status !== 'cancelled')
        .reduce((acc, booking) => {
          const bookingCheckIn = new Date(booking.checkInDate);
          const bookingCheckOut = new Date(booking.checkOutDate);
          const searchCheckIn = new Date(checkIn);
          const searchCheckOut = new Date(checkOut);

          if (!(searchCheckOut <= bookingCheckIn || searchCheckIn >= bookingCheckOut)) {
            acc.add(booking.roomId);
          }
          return acc;
        }, new Set());

      return rooms.filter(room => !bookedRooms.has(room.id));
    };

    const availableRooms = getAvailableRooms(
      searchFilters.checkInDate,
      searchFilters.checkOutDate
    );

    let result = availableRooms.filter(room => {
      // Price filter
      if (room.price < filters.priceRange[0] || room.price > filters.priceRange[1]) {
        return false;
      }

      // Bed type filter
      if (filters.bedType.length > 0 && !filters.bedType.includes(room.bedType)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const roomAmenities = new Set(room.amenities);
        const hasAllAmenities = filters.amenities.every(a => roomAmenities.has(a));
        if (!hasAllAmenities) return false;
      }

      return true;
    });

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'latest') {
      result.reverse();
    }

    return result;
  }, [filters, sortBy, searchFilters, bookings, rooms]);

  return (
    <main className="min-h-screen bg-gray-50 pt-6">
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-2">
            Danh Sách Phòng
          </h1>
          <p className="text-gray-600">
            Tìm phòng hoàn hảo cho kỳ nghỉ của bạn
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Filter onFilter={handleFilterChange} initialFilters={filters} />
          </motion.aside>

          {/* Rooms Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-3"
          >
            {/* Sort Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div className="text-gray-600 font-medium">
                Tìm thấy <span className="text-secondary-600 font-bold">{filteredRooms.length}</span> phòng
              </div>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setSavedSortBy(e.target.value);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none bg-white"
              >
                <option value="featured">Phổ Biến Nhất</option>
                <option value="price-low">Giá: Thấp Đến Cao</option>
                <option value="price-high">Giá: Cao Đến Thấp</option>
                <option value="latest">Mới Nhất</option>
              </select>
            </div>

            {/* Results */}
            {loading ? (
              <div className="flex flex-col items-center justify-center p-20 text-gray-500">
                 Đang tải dữ liệu phòng...
              </div>
            ) : filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRooms.map((room, index) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <RoomCard
                      room={room}
                      isAvailable={!bookings.some(b =>
                        b.roomId === room.id &&
                        b.status !== 'cancelled' &&
                        new Date(searchFilters.checkOutDate) > new Date(b.checkInDate) &&
                        new Date(searchFilters.checkInDate) < new Date(b.checkOutDate)
                      )}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="inline-block p-8 bg-white rounded-lg shadow-lg">
                  <p className="text-gray-600 text-lg">
                    Không tìm thấy phòng phù hợp. Vui lòng thử lại với các bộ lọc khác.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default RoomListPage;
