import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Maximize2, Clock, CheckCircle } from 'lucide-react';
import * as icons from 'lucide-react';
import { amenities } from '../data/mock';
import { useRooms } from '../hooks/useRooms';
import { useBooking } from '../hooks/useBooking';
import { formatCurrency, calculateNights } from '../utils/dateUtils';

const RoomDetailPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { searchFilters, startBooking } = useBooking();
  const { rooms, loading } = useRooms();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (loading) return <div className="text-center p-20">Đang tải phòng...</div>;

  const room = rooms.find(r => r.id === roomId);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary-900 mb-4">Không tìm thấy phòng</h1>
          <button
            onClick={() => navigate('/rooms')}
            className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors"
          >
            Quay Lại
          </button>
        </div>
      </div>
    );
  }

  // Tương thích ngược với cơ sở dữ liệu thật vì chúng không có mảng JSON images/amenities/features
  const roomAmenities = amenities.slice(0, 4); // Lấy mẫu 4 tiện nghi
  
  const nights = calculateNights(searchFilters.checkInDate, searchFilters.checkOutDate);
  const totalPrice = room.price * nights;

  const handleBooking = () => {
    startBooking({
      roomId: room.id,
      roomName: room.name,
      checkInDate: searchFilters.checkInDate || '',
      checkOutDate: searchFilters.checkOutDate || '',
      nights: nights || 1,
      price: room.price,
      totalPrice: totalPrice || room.price,
    });
    navigate('/booking');
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate('/rooms')}
          className="flex items-center gap-2 text-secondary-600 hover:text-secondary-700 mb-6 font-semibold"
        >
          <ChevronLeft size={20} />
          Quay Lại
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Image Gallery */}
            <div className="rounded-lg overflow-hidden shadow-lg bg-white">
              <div className="relative h-96 md:h-[500px] bg-black">
                <motion.img
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={room.images[currentImageIndex]}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />

                {/* Image Navigation */}
                {room.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}

                {/* Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {room.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 w-2'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="p-4 bg-gray-50 flex gap-2 overflow-x-auto">
                {room.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === currentImageIndex ? 'border-secondary-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Info */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-3xl font-bold text-primary-900">{room.name}</h1>
                    <p className="text-secondary-600 font-semibold">{room.category.toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-secondary-600">{formatCurrency(room.price)}</p>
                    <p className="text-gray-600 text-sm">/ đêm</p>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg">
                  <Maximize2 size={20} className="text-secondary-600" />
                  <div>
                    <p className="text-xs text-gray-600">Diện tích</p>
                    <p className="font-semibold text-primary-900">{room.area} m²</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg">
                  <Users size={20} className="text-secondary-600" />
                  <div>
                    <p className="text-xs text-gray-600">Khách</p>
                    <p className="font-semibold text-primary-900">{room.maxGuests} người</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg">
                  <Clock size={20} className="text-secondary-600" />
                  <div>
                    <p className="text-xs text-gray-600">Check-in</p>
                    <p className="font-semibold text-primary-900">{room.checkInTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg">
                  <Clock size={20} className="text-secondary-600" />
                  <div>
                    <p className="text-xs text-gray-600">Check-out</p>
                    <p className="font-semibold text-primary-900">{room.checkOutTime}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-bold text-primary-900 mb-3">Mô Tả Phòng</h3>
                <p className="text-gray-700 leading-relaxed">{room.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl font-bold text-primary-900 mb-3">Đặc Điểm Nổi Bật</h3>
                <ul className="grid grid-cols-2 gap-3">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-accent-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-bold text-primary-900 mb-4">Tiện Nghi Phòng</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {roomAmenities.map(amenity => {
                    const IconComponent = icons[amenity.icon];
                    return (
                      <div key={amenity.id} className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg">
                        {IconComponent && (
                          <IconComponent size={20} className="text-secondary-600 flex-shrink-0" />
                        )}
                        <span className="text-sm font-medium text-gray-700">{amenity.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 h-fit sticky top-6"
          >
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
              <h3 className="text-xl font-bold text-primary-900">Tóm Tắt Đặt Phòng</h3>

              {/* Booking Info */}
              <div className="space-y-2 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ngày đến:</span>
                  <span className="font-semibold text-primary-900">
                    {searchFilters.checkInDate || 'Chưa chọn'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ngày đi:</span>
                  <span className="font-semibold text-primary-900">
                    {searchFilters.checkOutDate || 'Chưa chọn'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Số đêm:</span>
                  <span className="font-semibold text-primary-900">
                    {nights || '0'}
                  </span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">{formatCurrency(room.price)} × {nights || 0}</span>
                  <span className="font-semibold text-primary-900">
                    {formatCurrency(totalPrice || 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí dịch vụ</span>
                  <span className="text-primary-900">0 ₫</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-bold text-primary-900">Tổng cộng:</span>
                <span className="text-2xl font-bold text-secondary-600">
                  {formatCurrency(totalPrice || 0)}
                </span>
              </div>

              {/* Booking Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBooking}
                className="w-full py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:shadow-lg hover:from-accent-600 hover:to-accent-700 transition-all font-bold cursor-pointer"
              >
                💚 Đặt Phòng Ngay
              </motion.button>

              <p className="text-xs text-gray-500 text-center">
                Thanh toán sau khi xác nhận
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default RoomDetailPage;
