import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Calendar, MapPin, DollarSign, User, Mail, Phone } from 'lucide-react';
import { useAuth } from '../hooks/useBooking';
import { useBooking } from '../hooks/useBooking';
import { formatCurrency } from '../utils/dateUtils';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { getUserBookings } = useBooking();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-primary-900 mb-4">Vui lòng đăng nhập</h1>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors"
          >
            Đăng Nhập
          </button>
        </div>
      </div>
    );
  }

  const userBookings = getUserBookings(user?.id);

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-2">
            Bảng Điều Khiển Khách Hàng
          </h1>
          <p className="text-gray-600">
            Quản lý các đặt phòng và thông tin cá nhân của bạn
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* User Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1 bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary-900 to-secondary-600 p-6 text-white">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-16 h-16 rounded-full border-4 border-white mb-4"
              />
              <h2 className="text-2xl font-bold">{user?.name}</h2>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-gray-700">
                <Mail size={18} className="text-secondary-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-semibold text-sm">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Phone size={18} className="text-secondary-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Số Điện Thoại</p>
                  <p className="font-semibold text-sm">{user?.phone || 'Chưa cập nhật'}</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors font-semibold"
              >
                <LogOut size={18} />
                Đăng Xuất
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Tổng Đặt Phòng</p>
                <p className="text-3xl font-bold text-primary-900">{userBookings.length}</p>
              </div>
              <Calendar size={40} className="text-secondary-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Đã Thanh Toán</p>
                <p className="text-3xl font-bold text-accent-500">
                  {userBookings.filter(b => b.status === 'confirmed').length}
                </p>
              </div>
              <DollarSign size={40} className="text-accent-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Đang Chờ</p>
                <p className="text-3xl font-bold text-blue-600">
                  {userBookings.filter(b => b.status === 'pending').length}
                </p>
              </div>
              <User size={40} className="text-blue-600" />
            </div>
          </motion.div>
        </div>

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-primary-900">Lịch Sử Đặt Phòng</h2>
            <button 
              onClick={() => navigate('/history')}
              className="text-secondary-600 hover:text-secondary-700 font-bold text-sm"
            >
              Xem tất cả giao dịch →
            </button>
          </div>

          {userBookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Mã Đơn</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Phòng</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ngày Đến</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ngày Đi</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tổng Tiền</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Trạng Thái</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Hành Động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {userBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-secondary-600">{booking.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{booking.roomName}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{booking.checkInDate}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{booking.checkOutDate}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-primary-900">
                        {formatCurrency(booking.totalPrice)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'pending'
                              ? 'bg-blue-100 text-blue-800'
                              : booking.status === 'confirmed'
                              ? 'bg-accent-100 text-accent-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {booking.status === 'pending' && 'Chờ Xác Nhận'}
                          {booking.status === 'confirmed' && 'Đã Thanh Toán'}
                          {booking.status === 'cancelled' && 'Đã Hủy'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-secondary-600 hover:text-secondary-700 font-semibold">
                          Xem Chi Tiết
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">Không có đặt phòng nào</h3>
              <p className="text-gray-500 mb-6">
                Bạn chưa có đặt phòng nào. Hãy bắt đầu đặt phòng tại Phong Luxury Hotel ngay!
              </p>
              <button
                onClick={() => navigate('/rooms')}
                className="px-6 py-2 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors font-semibold"
              >
                Khám Phá Phòng
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
};

export default DashboardPage;
