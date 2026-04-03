import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  MapPin, 
  CreditCard, 
  ChevronRight, 
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  Receipt
} from 'lucide-react';
import { useAuth } from '../hooks/useBooking';
import { useBooking } from '../hooks/useBooking';
import { formatCurrency } from '../utils/dateUtils';

const HistoryPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { getUserBookings } = useBooking();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100"
        >
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle size={32} />
          </div>
          <h1 className="text-2xl font-bold text-primary-900 mb-4">Quyền Truy Cập Bị Từ Chối</h1>
          <p className="text-gray-600 mb-8">Vui lòng đăng nhập để xem lịch sử giao dịch và đặt phòng của bạn.</p>
          <button
            onClick={() => navigate('/login')}
            className="w-full px-6 py-3 bg-secondary-600 text-white rounded-xl hover:bg-secondary-700 transition-all font-bold shadow-lg shadow-secondary-200"
          >
            Đăng Nhập Ngay
          </button>
        </motion.div>
      </div>
    );
  }

  const userBookings = getUserBookings(user?.id);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'confirmed':
        return {
          bg: 'bg-accent-50',
          text: 'text-accent-700',
          border: 'border-accent-200',
          icon: <CheckCircle size={14} />,
          label: 'Đã Thanh Toán'
        };
      case 'pending':
        return {
          bg: 'bg-blue-50',
          text: 'text-blue-700',
          border: 'border-blue-200',
          icon: <Clock size={14} />,
          label: 'Chờ Xác Nhận'
        };
      case 'cancelled':
        return {
          bg: 'bg-red-50',
          text: 'text-red-700',
          border: 'border-red-200',
          icon: <XCircle size={14} />,
          label: 'Đã Hủy'
        };
      default:
        return {
          bg: 'bg-gray-50',
          text: 'text-gray-700',
          border: 'border-gray-200',
          icon: <Clock size={14} />,
          label: status
        };
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-secondary-600 hover:text-secondary-700 mb-4 font-semibold group transition-all"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              Quay lại Bảng Điều Khiển
            </button>
            <h1 className="text-4xl font-extrabold text-primary-900 tracking-tight">
              Lịch Sử Giao Dịch
            </h1>
            <p className="text-gray-500 mt-2 flex items-center gap-2">
              <Receipt size={18} />
              Theo dõi và quản lý mọi đặt phòng của bạn tại đây
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="bg-secondary-50 p-3 rounded-xl">
              <Calendar className="text-secondary-600" size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Tổng Đặt Phòng</p>
              <p className="text-xl font-bold text-primary-900">{userBookings.length} Đơn hàng</p>
            </div>
          </motion.div>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {userBookings.length > 0 ? (
            userBookings.map((booking, index) => {
              const status = getStatusStyle(booking.status);
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group"
                >
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      {/* Left: Info */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-secondary-500 bg-secondary-50 px-3 py-1 rounded-full border border-secondary-100">
                            {booking.id}
                          </span>
                          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${status.bg} ${status.text} ${status.border}`}>
                            {status.icon}
                            {status.label}
                          </div>
                        </div>

                        <h3 className="text-2xl font-bold text-primary-900 group-hover:text-secondary-600 transition-colors">
                          {booking.roomName || 'Phòng Cao Cấp'}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex items-center gap-3 text-gray-600">
                            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                              <Calendar size={16} />
                            </div>
                            <div className="text-sm">
                              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Thời gian</p>
                              <p className="font-semibold">{booking.checkInDate} — {booking.checkOutDate}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-gray-600">
                            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                              <CreditCard size={16} />
                            </div>
                            <div className="text-sm">
                              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Thanh toán</p>
                              <p className="font-semibold uppercase">{booking.paymentMethod === 'cod' ? 'Tại quầy' : booking.paymentMethod}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Price & CTA */}
                      <div className="flex flex-col justify-between items-end gap-6 text-right">
                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Tổng cộng tiền</p>
                          <p className="text-3xl font-black text-primary-900">
                            {formatCurrency(booking.totalPrice)}
                          </p>
                        </div>
                        <button 
                          onClick={() => navigate(`/booking-confirmation/${booking.id}`)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-primary-900 transition-all font-bold text-sm shadow-lg shadow-gray-200"
                        >
                          Xem Chi Tiết
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* Subtle progress bar background if needed */}
                  <div className="h-1.5 w-full bg-gray-50 relative overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                      className={`h-full absolute top-0 left-0 ${booking.status === 'confirmed' ? 'bg-accent-500' : 'bg-secondary-300'}`}
                    />
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-20 rounded-3xl border border-dashed border-gray-300 text-center"
            >
              <div className="w-24 h-24 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-8">
                <MapPin size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Hành Trình Chưa Bắt Đầu</h3>
              <p className="text-gray-500 mb-10 max-w-sm mx-auto">
                Bạn chưa có bất kỳ giao dịch nào. Hãy khám phá những căn phòng tuyệt vời tại Phong Luxury Hotel ngay hôm nay!
              </p>
              <button
                onClick={() => navigate('/rooms')}
                className="px-10 py-4 bg-gradient-to-r from-secondary-600 to-primary-900 text-white rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all font-bold text-lg"
              >
                Khám Phá Danh Sách Phòng
              </button>
            </motion.div>
          )}
        </div>

        {/* Bottom Support Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 p-8 bg-gradient-to-br from-primary-900 to-secondary-800 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
        >
          <div className="text-center md:text-left">
            <h4 className="text-xl font-extrabold mb-2 text-accent-400">Cần Hỗ Trợ Giao Dịch?</h4>
            <p className="text-primary-100 text-sm max-w-md">
              Mọi thắc mắc về đơn hàng hoặc thanh toán, vui lòng liên hệ bộ phận hỗ trợ 24/7 của chúng tôi để được giải đáp nhanh nhất.
            </p>
          </div>
          <button 
            onClick={() => navigate('/contact')}
            className="px-8 py-4 bg-white text-primary-900 rounded-xl font-black hover:bg-accent-400 hover:text-white transition-all shadow-lg"
          >
            LIÊN HỆ NGAY
          </button>
        </motion.div>
      </div>
    </main>
  );
};

export default HistoryPage;
