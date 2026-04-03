import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { amenities } from '../../data/mock';

const Filter = ({ onFilter, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 5000000],
    bedType: [],
    amenities: [],
    ...initialFilters,
  });

  const [expandedSections, setExpandedSections] = useState({
    price: true,
    bedType: true,
    amenities: false,
  });

  const handlePriceChange = (e, index) => {
    const newRange = [...filters.priceRange];
    newRange[index] = parseInt(e.target.value);
    setFilters(prev => ({ ...prev, priceRange: newRange }));
    onFilter({ ...filters, priceRange: newRange });
  };

  const handleCheckboxChange = (category, value) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      const current = newFilters[category] || [];
      
      if (current.includes(value)) {
        newFilters[category] = current.filter(item => item !== value);
      } else {
        newFilters[category] = [...current, value];
      }
      
      onFilter(newFilters);
      return newFilters;
    });
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const bedTypes = ['Single', 'Double', 'King Size', 'Twin'];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      {/* Price Range */}
      <div>
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-4 group"
        >
          <h3 className="text-lg font-bold text-primary-900 group-hover:text-secondary-600 transition-colors">
            Khoảng Giá
          </h3>
          <motion.div
            animate={{ rotate: expandedSections.price ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-secondary-600" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expandedSections.price && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Từ: {(filters.priceRange[0] / 1000000).toFixed(1)}M
                </label>
                <input
                  type="range"
                  min="0"
                  max="5000000"
                  step="100000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceChange(e, 0)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Đến: {(filters.priceRange[1] / 1000000).toFixed(1)}M
                </label>
                <input
                  type="range"
                  min="0"
                  max="5000000"
                  step="100000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceChange(e, 1)}
                  className="w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bed Type */}
      <div>
        <button
          onClick={() => toggleSection('bedType')}
          className="flex items-center justify-between w-full mb-4 group"
        >
          <h3 className="text-lg font-bold text-primary-900 group-hover:text-secondary-600 transition-colors">
            Loại Giường
          </h3>
          <motion.div
            animate={{ rotate: expandedSections.bedType ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-secondary-600" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expandedSections.bedType && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              {bedTypes.map(type => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.bedType?.includes(type) || false}
                    onChange={() => handleCheckboxChange('bedType', type)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-gray-700 group-hover:text-secondary-600 transition-colors">
                    {type}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Amenities */}
      <div>
        <button
          onClick={() => toggleSection('amenities')}
          className="flex items-center justify-between w-full mb-4 group"
        >
          <h3 className="text-lg font-bold text-primary-900 group-hover:text-secondary-600 transition-colors">
            Tiện Nghi
          </h3>
          <motion.div
            animate={{ rotate: expandedSections.amenities ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-secondary-600" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expandedSections.amenities && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              {amenities.slice(0, 8).map(amenity => (
                <label key={amenity.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.amenities?.includes(amenity.id) || false}
                    onChange={() => handleCheckboxChange('amenities', amenity.id)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-gray-700 group-hover:text-secondary-600 transition-colors text-sm">
                    {amenity.name}
                  </span>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          setFilters({
            priceRange: [0, 5000000],
            bedType: [],
            amenities: [],
          });
          onFilter({
            priceRange: [0, 5000000],
            bedType: [],
            amenities: [],
          });
        }}
        className="w-full py-2 bg-primary-100 text-primary-900 rounded-lg hover:bg-primary-200 transition-colors font-semibold"
      >
        Xóa Bộ Lọc
      </button>
    </div>
  );
};

export default Filter;
