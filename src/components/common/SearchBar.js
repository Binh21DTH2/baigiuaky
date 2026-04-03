import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Users } from 'lucide-react';
import { useBooking } from '../../hooks/useBooking';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const SearchBar = () => {
  const navigate = useNavigate();
  const { updateSearchFilters } = useBooking();
  // Lưu search filters vào localStorage
  const [savedFilters, setSavedFilters] = useLocalStorage('searchFilters', {
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
  });
  
  const [formData, setFormData] = useState(savedFilters);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newData = {
      ...formData,
      [name]: value,
    };
    setFormData(newData);
    // Tự động lưu vào localStorage khi thay đổi
    setSavedFilters(newData);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateSearchFilters(formData);
    // Lưu filters khi search
    setSavedFilters(formData);
    navigate('/rooms');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form
        onSubmit={handleSearch}
        className="bg-white rounded-lg shadow-luxury p-4 md:p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        {/* Check-in Date */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-primary-900 mb-2 flex items-center gap-1">
            <Calendar size={16} className="text-secondary-600" />
            Ngày Đến
          </label>
          <input
            type="date"
            name="checkInDate"
            value={formData.checkInDate}
            onChange={handleInputChange}
            required
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Check-out Date */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-primary-900 mb-2 flex items-center gap-1">
            <Calendar size={16} className="text-secondary-600" />
            Ngày Đi
          </label>
          <input
            type="date"
            name="checkOutDate"
            value={formData.checkOutDate}
            onChange={handleInputChange}
            required
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Guests */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-primary-900 mb-2 flex items-center gap-1">
            <Users size={16} className="text-secondary-600" />
            Số Khách
          </label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent outline-none transition-all bg-white"
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} khách</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full px-6 py-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:from-accent-600 hover:to-accent-700 transition-all font-semibold flex items-center justify-center gap-2 md:h-10"
        >
          <Search size={18} />
          <span className="hidden md:inline">Tìm Kiếm</span>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
