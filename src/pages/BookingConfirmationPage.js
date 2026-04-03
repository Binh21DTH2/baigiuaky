import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, ArrowRight, Mail } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import { formatCurrency } from '../utils/dateUtils';

const BookingConfirmationPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { getBookingById } = useBooking();

  const booking = getBookingById(bookingId);

  // Move useEffect before conditional return
  useEffect(() => {
    // Auto-scroll to top
    window.scrollTo(0, 0);
  }, []);

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-primary-900 mb-4">Không tìm thấy đơn đặt phòng</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors"
          >
            Quay Về Trang Chủ
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-accent-50 to-accent-100 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success Message */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ delay: 0.3, duration: 1 }}
            className="inline-block"
          >
            <CheckCircle size={80} className="text-accent-500 mb-4" />
          </motion.div>
          <h1 className="text-4xl font-bold text-primary-900 mb-2">
            Đặt Phòng Thành Công!
          </h1>
          <p className="text-gray-600 text-lg">
            Cảm ơn bạn đã chọn Phong Luxury Hotel
          </p>
        </motion.div>

        {/* Confirmation Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-2xl overflow-hidden mb-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-accent-500 to-secondary-600 text-white p-6">
            <h2 className="text-2xl font-bold mb-4">Chi Tiết Đặt Phòng</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-accent-100 mb-1">Mã Đơn</p>
                <p className="font-bold text-lg">{booking.id}</p>
              </div>
              <div className="text-right">
                <p className="text-accent-100 mb-1">Trạng Thái</p>
                <p className="font-bold text-lg capitalize">{booking.status}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Guest Info */}
            <div>
              <h3 className="text-lg font-bold text-primary-900 mb-3">Thông Tin Khách Hàng</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Họ Tên</p>
                  <p className="font-semibold text-primary-900">{booking.guestInfo.fullName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-semibold text-primary-900">{booking.guestInfo.email}</p>
                </div>
                <div>
                  <p className="text-gray-600">Số Điện Thoại</p>
                  <p className="font-semibold text-primary-900">{booking.guestInfo.phone}</p>
                </div>
                <div>
                  <p className="text-gray-600">Số CCCD</p>
                  <p className="font-semibold text-primary-900">{booking.guestInfo.idNumber}</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Room Info */}
            <div>
              <h3 className="text-lg font-bold text-primary-900 mb-3">Thông Tin Phòng</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Phòng</p>
                  <p className="font-semibold text-primary-900">{booking.roomName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Ngày Đến</p>
                  <p className="font-semibold text-primary-900">{booking.checkInDate}</p>
                </div>
                <div>
                  <p className="text-gray-600">Ngày Đi</p>
                  <p className="font-semibold text-primary-900">{booking.checkOutDate}</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Price Breakdown */}
            <div>
              <h3 className="text-lg font-bold text-primary-900 mb-3">Chi Tiết Thanh Toán</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {formatCurrency(booking.price)} × {booking.nights} đêm
                  </span>
                  <span className="font-semibold text-primary-900">
                    {formatCurrency(booking.totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Phí Dịch Vụ</span>
                  <span className="font-semibold text-primary-900">0 ₫</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Giảm Giá</span>
                  <span className="font-semibold text-primary-900">0 ₫</span>
                </div>

                {/* Total */}
                <div className="bg-secondary-50 p-3 rounded-lg flex justify-between items-center">
                  <span className="font-bold text-primary-900">Tổng Cộng</span>
                  <span className="text-2xl font-bold text-secondary-600">
                    {formatCurrency(booking.totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className="text-lg font-bold text-primary-900 mb-3">Phương Thức Thanh Toán</h3>
              <p className="text-sm text-gray-700 bg-primary-50 p-3 rounded-lg">
                {booking.paymentMethod === 'cod' && '💳 Thanh Toán Tại Quầy (COD) - Trả tiền khi nhận phòng'}
                {booking.paymentMethod === 'card' && '💳 Thẻ Tín Dụng/Ghi Nợ'}
                {booking.paymentMethod === 'vnpay' && '💳 VNPay'}
              </p>
            </div>

            {/* Special Requests */}
            {booking.specialRequests && (
              <div>
                <h3 className="text-lg font-bold text-primary-900 mb-3">Yêu Cầu Đặc Biệt</h3>
                <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg italic">
                  "{booking.specialRequests}"
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Mail size={16} />
              <span>Xác nhận đã được gửi đến {booking.guestInfo.email}</span>
            </div>
            <p className="text-xs text-gray-500">
              Bạn sẽ nhận được email xác nhận chi tiết đặt phòng. Vui lòng kiểm tra inbox hoặc spam folder nếu không thấy.
            </p>
          </div>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
        >
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-accent-500">
            <h4 className="font-bold text-primary-900 mb-2">✓ Điều Gì Sẽ Xảy Ra Tiếp Theo?</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Nhận email xác nhận đặt phòng</li>
              <li>• Check-in vào ngày {booking.checkInDate}</li>
              <li>• Trả phòng vào ngày {booking.checkOutDate}</li>
              <li>• Thanh toán tại quầy (nếu là COD)</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-secondary-600">
            <h4 className="font-bold text-primary-900 mb-2">📞 Cần Hỗ Trợ?</h4>
            <p className="text-sm text-gray-700 mb-3">
              Liên hệ với chúng tôi nếu bạn có bất kỳ câu hỏi nào:
            </p>
            <p className="text-sm font-semibold text-secondary-600">
              +84 (0) 123 456 789
            </p>
            <p className="text-sm text-gray-600">
              support@phong.hotel
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-primary-900 text-primary-900 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
          >
            <Download size={18} />
            <span className="hidden sm:inline">In / Lưu Lại</span>
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors font-semibold"
          >
            <span className="hidden sm:inline">Xem Lịch Sử Đặt Phòng</span>
            <span className="sm:hidden">Dashboard</span>
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors font-semibold"
          >
            <span>Quay Về Trang Chủ</span>
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </main>
  );
};

export default BookingConfirmationPage;
