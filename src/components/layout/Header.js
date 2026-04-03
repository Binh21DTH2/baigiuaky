import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Home, DoorOpen, Package, LogIn, Clock } from 'lucide-react';
import { useAuth } from '../../hooks/useBooking';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleBooking = () => {
    navigate('/rooms');
    setIsMenuOpen(false);
  };

  const menuItems = [
    { label: 'Trang Chủ', href: '/', icon: Home },
    { label: 'Loại Phòng', href: '/rooms', icon: DoorOpen },
    { label: 'Tiện Ích', href: '/services', icon: Package },
    { label: 'Blog', href: '/blog', icon: null },
    { label: 'Liên Hệ', href: '/contact', icon: null },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-900 to-secondary-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-primary-900 text-lg">Phong</span>
              <span className="text-xs text-secondary-600">Luxury Hotel</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-primary-900 hover:text-secondary-600 transition-colors font-medium text-sm group relative"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* User Area */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <div className="relative group hidden md:block">
                <button className="flex items-center gap-2 px-3 py-2 bg-primary-50 rounded-lg focus:outline-none">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border shadow-sm"
                  />
                  <span className="text-sm font-bold text-primary-900">{user.name}</span>
                </button>
                {/* Dropdown - Glassmorphism */}
                <div className="absolute right-0 mt-2 w-52 bg-white/70 backdrop-blur-xl border border-white/40 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden transform group-hover:translate-y-0 translate-y-2">
                  <div className="py-2">
                    <Link
                      to="/admin/rooms"
                      className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-secondary-50 hover:text-secondary-600 transition-colors"
                    >
                      <DoorOpen size={18} /> Quản lý phòng
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-secondary-50 hover:text-secondary-600 transition-colors"
                    >
                      <Package size={18} /> Cài Đặt
                    </Link>
                    <Link
                      to="/history"
                      className="flex items-center gap-3 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-secondary-50 hover:text-secondary-600 transition-colors"
                    >
                      <Clock size={18} /> Lịch Sử Đặt Phòng
                    </Link>
                    <div className="h-px bg-gray-200/50 my-1 mx-4"></div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-5 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={18} /> Đăng Xuất
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors flex items-center gap-1"
                >
                  <LogIn size={18} />
                  Đăng Nhập
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-secondary-600 text-white hover:bg-secondary-700 rounded-lg transition-colors flex items-center gap-1 font-medium"
                >
                  <User size={18} />
                  Đăng Ký
                </Link>
              </div>
            )}

            <button
              onClick={handleBooking}
              className="hidden sm:block px-4 py-2 bg-accent-500 text-white hover:bg-accent-600 rounded-lg transition-colors font-medium"
            >
              Đặt Ngay
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-primary-50 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-primary-100 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="block px-4 py-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                to="/history"
                className="block px-4 py-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Lịch Sử Đặt Phòng
              </Link>
            )}
            <hr className="my-2 border-primary-100" />
            <button
              onClick={handleBooking}
              className="w-full px-4 py-2 bg-accent-500 text-white hover:bg-accent-600 rounded-lg transition-colors font-medium"
            >
              Đặt Ngay
            </button>
            {!isAuthenticated && (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-primary-900 hover:bg-primary-50 rounded-lg transition-colors text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Đăng Nhập
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 bg-secondary-600 text-white hover:bg-secondary-700 rounded-lg transition-colors text-center font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Đăng Ký
                </Link>
              </>
            )}
            {isAuthenticated && user && (
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
              >
                Đăng Xuất
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
