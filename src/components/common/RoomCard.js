import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Maximize2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/dateUtils';

const RoomCard = ({ room, isAvailable = true }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageChange = (direction) => {
    const totalImages = room.images?.length || 1;
    if (direction === 'next') {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
    } else {
      setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
    }
  };

  const displayImage = room.images?.[currentImageIndex] || room.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <motion.img
          src={displayImage}
          alt={room.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          {isAvailable ? (
            <div className="bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              Còn Phòng
            </div>
          ) : (
            <div className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Hết Phòng
            </div>
          )}
        </div>

        {/* Price Badge */}
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-secondary-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
            {formatCurrency(room.price)} / đêm
          </div>
        </div>

        {/* Image Carousel */}
        {room.images && room.images.length > 1 && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => handleImageChange('prev')}
              className="bg-white/80 hover:bg-white p-1 rounded-full transition-colors"
            >
              <ChevronRight size={16} className="rotate-180" />
            </button>
            <div className="flex gap-1">
              {room.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 w-1.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-secondary-600  w-4' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => handleImageChange('next')}
              className="bg-white/80 hover:bg-white p-1 rounded-full transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* View Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center"
        >
          <Link
            to={`/rooms/${room.id}`}
            className="bg-secondary-600 text-white px-6 py-2 rounded-lg hover:bg-secondary-700 transition-colors font-semibold"
          >
            Xem Chi Tiết
          </Link>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="inline-block bg-primary-100 text-primary-900 px-2 py-1 rounded text-xs font-semibold">
            {room.category.toUpperCase()}
          </span>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < 4 ? 'fill-secondary-600 text-secondary-600' : 'text-gray-300'}
              />
            ))}
          </div>
        </div>

        {/* Room Name */}
        <h3 className="text-lg font-bold text-primary-900 mb-3 group-hover:text-secondary-600 transition-colors">
          {room.name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {room.description}
        </p>

        {/* Features */}
        <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Maximize2 size={16} className="text-secondary-600" />
            <span>{room.area} m²</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Users size={16} className="text-secondary-600" />
            <span>{room.bedType} • {room.maxGuests} khách</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <MapPin size={16} className="text-secondary-600" />
            <span>Tầng 5</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to={`/rooms/${room.id}`}
          className="w-full block text-center bg-gradient-to-r from-primary-900 to-secondary-600 text-white py-2 rounded-lg hover:shadow-lg transition-all font-semibold"
        >
          Đặt Phòng Này
        </Link>
      </div>
    </motion.div>
  );
};

export default RoomCard;
