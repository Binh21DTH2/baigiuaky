import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Loader } from 'lucide-react';
import { useAuth } from '../hooks/useBooking';
import { validateEmail } from '../utils/dateUtils';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ submit: 'Đăng nhập thất bại. Vui lòng thử lại.' });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 to-secondary-700 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Form Container */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-900 to-secondary-600 p-8 text-white">
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="font-bold text-lg text-gradient bg-gradient-to-br from-primary-900 to-secondary-600 bg-clip-text text-transparent">
                  P
                </span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Phong</h3>
                <p className="text-xs text-secondary-200">Luxury Hotel</p>
              </div>
            </motion.div>

            <h1 className="text-3xl font-bold text-center">Đăng Nhập</h1>
            <p className="text-center text-secondary-100 mt-2">
              Chào mừng trở lại
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Message */}
              {errors.submit && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm"
                >
                  {errors.submit}
                </motion.div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email@example.com"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-primary-900 mb-2">
                  Mật Khẩu
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary-600 focus:border-transparent outline-none transition-all ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  <span className="text-gray-700">Ghi nhớ tôi</span>
                </label>
                <button type="button" className="text-secondary-600 hover:text-secondary-700 font-semibold bg-none border-none cursor-pointer">
                  Quên mật khẩu?
                </button>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full py-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Đang Đăng Nhập...
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    Đăng Nhập
                  </>
                )}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-0.5 bg-gray-200"></div>
              <span className="text-gray-500 text-sm">Hoặc</span>
              <div className="flex-1 h-0.5 bg-gray-200"></div>
            </div>

            {/* Demo Button */}
            <button
              onClick={() => {
                setFormData({ email: 'demo@example.com', password: 'password123' });
              }}
              className="w-full py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              Thử Với Tài Khoản Demo
            </button>
          </div>

          {/* Footer */}
          <div className="px-8 py-4 bg-gray-50 border-t border-gray-200 text-center text-sm text-gray-600">
            Chưa có tài khoản?{' '}
            <Link
              to="/register"
              className="text-secondary-600 hover:text-secondary-700 font-semibold"
            >
              Đăng Ký
            </Link>
          </div>
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20 text-white text-sm"
        >
          <p className="font-semibold mb-2">💡 Ví Dụ Đăng Nhập:</p>
          <p className="text-white/80">Email: demo@example.com</p>
          <p className="text-white/80">Mật khẩu: password123</p>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default LoginPage;
