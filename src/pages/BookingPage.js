import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import { useAuth } from '../hooks/useBooking';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatCurrency } from '../utils/dateUtils';
import { validateEmail, validatePhoneNumber, validateIdNumber } from '../utils/dateUtils';

const BookingPage = () => {
  const navigate = useNavigate();
  const { currentBooking, confirmBooking } = useBooking();
  const { user, login, isAuthenticated } = useAuth();
  
  // Lưu booking form data vào localStorage
  const [savedFormData, setSavedFormData] = useLocalStorage('bookingFormData', {
    fullName: '',
    email: '',
    phone: '',
    idNumber: '',
    idType: 'cccd',
    specialRequests: '',
    paymentMethod: 'cod',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);

  // Khởi tạo formData từ localStorage + user data
  const [formData, setFormData] = useState(() => ({
    ...savedFormData,
    fullName: user?.name || savedFormData.fullName || '',
    email: user?.email || savedFormData.email || '',
    phone: user?.phone || savedFormData.phone || '',
    idNumber: user?.idNumber || savedFormData.idNumber || '',
  }));

  if (!currentBooking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-primary-900 mb-4">Không có phòng được chọn</h1>
          <button
            onClick={() => navigate('/rooms')}
            className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors"
          >
            Quay Lại Tìm Phòng
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newData = {
      ...formData,
      [name]: value,
    };
    setFormData(newData);
    // Tự động lưu vào localStorage
    setSavedFormData(newData);
    
    // Show QR code when card payment is selected
    if (name === 'paymentMethod' && value === 'card') {
      setShowQRCode(true);
    } else if (name === 'paymentMethod') {
      setShowQRCode(false);
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Vui lòng nhập họ tên';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }
    if (!validateIdNumber(formData.idNumber)) {
      newErrors.idNumber = 'Số CCCD không hợp lệ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (validateStep1()) {
        setCurrentStep(2);
      }
    } else {
      setCurrentStep(3);
    }
  };

  const handleConfirmBooking = async () => {
    if (!isAuthenticated) {
      // Auto login with email
      try {
        await login(formData.email, 'password123');
      } catch (err) {
        // Error logged
      }
    }

    const booking = await confirmBooking({
      ...currentBooking,
      guestInfo: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        idNumber: formData.idNumber,
        idType: formData.idType,
      },
      specialRequests: formData.specialRequests,
      paymentMethod: formData.paymentMethod,
    });

    // Show success notification
    setShowSuccess(true);
    
    // Navigate to confirmation after showing the notification
    setTimeout(() => {
      navigate(`/booking-confirmation/${booking.bookingId}`);
    }, 2500);
  };

  const steps = [
    { number: 1, label: 'Thông Tin Khách' },
    { number: 2, label: 'Yêu Cầu Đặc Biệt' },
    { number: 3, label: 'Thanh Toán' },
  ];

  return (
    <>
      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed top-6 right-6 z-50"
          >
            <div className="bg-white rounded-lg shadow-2xl p-6 max-w-sm border-l-4 border-accent-500">
              <div className="flex items-start gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="flex-shrink-0"
                >
                  <CheckCircle size={32} className="text-accent-500" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-bold text-accent-600 mb-1">
                    ✅ Đặt Phòng Thành Công!
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Đơn đặt phòng của bạn đã được xác nhận. Chúng tôi sẽ chuyển hướng để xem chi tiết...
                  </p>
                </div>
              </div>
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 2.5, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 bg-accent-500 origin-left"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate('/rooms')}
          className="flex items-center gap-2 text-secondary-600 hover:text-secondary-700 mb-6 font-semibold"
        >
          <ArrowLeft size={20} />
          Quay Lại
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-2"
          >
            {/* Steps */}
            <div className="flex gap-4 mb-8">
              {steps.map((step, idx) => (
                <div key={step.number} className="flex items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      currentStep >= step.number
                        ? 'bg-secondary-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {currentStep > step.number ? <Check size={20} /> : step.number}
                  </motion.div>
                  <div className="hidden sm:block">
                    <p
                      className={`text-xs font-semibold ml-2 transition-colors ${
                        currentStep >= step.number ? 'text-secondary-600' : 'text-gray-500'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`h-0.5 w-8 ml-4 transition-colors ${
                        currentStep > step.number ? 'bg-secondary-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
              {/* Step 1: Guest Info */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold text-primary-900">Thông Tin Khách Hàng</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-primary-900 mb-2">
                        Họ Tên *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all ${
                          errors.fullName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Nguyễn Văn A"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-900 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="email@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-900 mb-2">
                        Số Điện Thoại *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="0901234567"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-primary-900 mb-2">
                        Loại Giấy Tờ
                      </label>
                      <select
                        name="idType"
                        value={formData.idType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all bg-white"
                      >
                        <option value="cccd">CCCD/CMT</option>
                        <option value="passport">Hộ Chiếu</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-primary-900 mb-2">
                        Số CCCD/CMT *
                      </label>
                      <input
                        type="text"
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all ${
                          errors.idNumber ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="012345678901"
                      />
                      {errors.idNumber && (
                        <p className="text-red-500 text-sm mt-1">{errors.idNumber}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Special Requests */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold text-primary-900">Yêu Cầu Đặc Biệt</h2>

                  <div>
                    <label className="block text-sm font-semibold text-primary-900 mb-2">
                      Ghi Chú / Yêu Cầu Đặc Biệt
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows="5"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-600 outline-none transition-all resize-none"
                      placeholder="Ví dụ: Cần giường cạnh cửa sổ, không gọi điện thoại sáng,..."
                    />
                    <p className="text-gray-500 text-sm mt-2">
                      Chia sẻ bất kỳ yêu cầu đặc biệt nào để chúng tôi chuẩn bị phòng tốt hơn
                    </p>
                  </div>

                  {/* Info Box */}
                  <div className="bg-primary-50 p-4 rounded-lg border border-primary-200">
                    <p className="text-sm text-primary-900">
                      <span className="font-semibold">💡 Mẹo:</span> Hãy cho chúng tôi biết về những preference của bạn như phòng yên tĩnh, gần thang máy, v.v.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold text-primary-900">Phương Thức Thanh Toán</h2>

                  <div className="space-y-3">
                    {[
                      { id: 'cod', label: 'Thanh Toán Tại Quầy (COD)', desc: 'Trả tiền khi nhận phòng' },
                      { id: 'card', label: 'Thẻ Tín Dụng/Ghi Nợ', desc: 'Thanh toán ngay với thẻ' },
                      { id: 'vnpay', label: 'VNPay', desc: 'Thanh toán qua ví điện tử' },
                    ].map(method => (
                      <label
                        key={method.id}
                        className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.paymentMethod === method.id
                            ? 'border-secondary-600 bg-secondary-50'
                            : 'border-gray-200 hover:border-secondary-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={formData.paymentMethod === method.id}
                          onChange={handleInputChange}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="font-semibold text-primary-900">{method.label}</p>
                          <p className="text-sm text-gray-600">{method.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* QR Code for Card Payment */}
                  {showQRCode && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -10 }}
                      className="bg-gradient-to-br from-secondary-50 to-secondary-100 p-6 rounded-lg border-2 border-secondary-300 text-center"
                    >
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-secondary-700 mb-3">
                          📱 QR Code Thanh Toán Thẻ Tín Dụng
                        </p>
                        <div className="flex justify-center">
                          <div className="bg-white p-4 rounded-lg shadow-lg">
                            {/* QR Code - Using API to generate */}
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CARD_PAYMENT_${currentBooking?.id || 'PHONG_HOTEL'}_${formData.email}`}
                              alt="QR Code for Card Payment"
                              className="w-48 h-48"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg text-left text-sm">
                        <p className="text-gray-700 mb-2">
                          <span className="font-semibold">💳 Hướng dẫn:</span>
                        </p>
                        <ul className="text-gray-600 space-y-1 list-disc list-inside">
                          <li>Quét mã QR bằng điện thoại của bạn</li>
                          <li>Nhập thông tin thẻ tín dụng</li>
                          <li>Xác nhận giao dịch</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {/* Terms */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <label className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-1 w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">
                        Tôi đợng ý với <span className="font-semibold cursor-pointer hover:text-secondary-600">Điều Khoản & Điều Kiện</span> của Phong Luxury Hotel
                      </span>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Quay Lại
                  </button>
                )}
                {currentStep < 3 ? (
                  <button
                    onClick={handleNextStep}
                    className="flex-1 md:flex-initial px-6 py-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 ml-auto"
                  >
                    Tiếp Tục
                    <ChevronRight size={18} />
                  </button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirmBooking}
                    className="flex-1 md:flex-initial px-6 py-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold ml-auto"
                  >
                    Xác Nhận Đặt Phòng
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 h-fit sticky top-6"
          >
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
              <h3 className="text-xl font-bold text-primary-900">Tóm Tắt Đơn Hàng</h3>

              {/* Room Info */}
              <div className="pb-4 border-b border-gray-200">
                <p className="text-gray-600 text-sm">Phòng</p>
                <p className="font-semibold text-primary-900">{currentBooking.roomName}</p>
              </div>

              {/* Dates */}
              <div className="space-y-2 pb-4 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ngày đến:</span>
                  <span className="font-semibold">{currentBooking.checkInDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ngày đi:</span>
                  <span className="font-semibold">{currentBooking.checkOutDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Số đêm:</span>
                  <span className="font-semibold">{currentBooking.nights}</span>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm">
                    {formatCurrency(currentBooking.price)} × {currentBooking.nights}
                  </span>
                  <span className="font-semibold text-primary-900">
                    {formatCurrency(currentBooking.totalPrice)}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-2">
                <span className="font-bold text-primary-900">Tổng Cộng:</span>
                <span className="text-2xl font-bold text-secondary-600">
                  {formatCurrency(currentBooking.totalPrice)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
    </>
  );
};

export default BookingPage;
