import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50/30">
      
      {/* Banner */}
      <div className="relative h-80 bg-slate-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80" 
          alt="Contact Header" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white p-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Liên Hệ Với Chúng Tôi</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Luôn sẵn sàng hỗ trợ bạn 24/7 để mang đến trải nghiệm lưu trú trọn vẹn nhất.</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Thông Tin */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1 space-y-6">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Thông Tin Liên Hệ</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary-50 text-secondary-600 rounded-xl"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Địa Chỉ</h4>
                    <p className="text-slate-500 mt-1">123 Đường Trần Phú, Phường Lộc Thọ,<br/>Thành phố Nha Trang, Việt Nam</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary-50 text-secondary-600 rounded-xl"><Phone size={24} /></div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Điện Thoại</h4>
                    <p className="text-slate-500 mt-1">+84 (0) 258 388 8888<br/>Hotline: 1900 1000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary-50 text-secondary-600 rounded-xl"><Mail size={24} /></div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Email</h4>
                    <p className="text-slate-500 mt-1">info@phongluxury.com<br/>booking@phongluxury.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary-50 text-secondary-600 rounded-xl"><Clock size={24} /></div>
                  <div>
                    <h4 className="font-semibold text-slate-800">Giờ Làm Việc</h4>
                    <p className="text-slate-500 mt-1">Lễ Tân: 24/7<br/>Hệ Thống Đặt Phòng: 8:00 - 22:00</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-8 shadow-xl border border-white/50 h-full">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Gửi Tin Nhắn</h3>
              <p className="text-slate-500 mb-8">Chúng tôi sẽ cố gắng phản hồi sớm nhất có thể.</p>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Tin nhắn đã gửi!"); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Họ Tên</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="Nguyễn Văn A" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="nguyenvana@example.com" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Chủ Đề Tiêu Đề</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="Cần tư vấn đặt phòng đoàn" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nội Dung</label>
                  <textarea rows="5" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="Lời nhắn của bạn..." required></textarea>
                </div>
                <button type="submit" className="flex items-center gap-2 justify-center w-full md:w-auto px-8 py-3 bg-secondary-600 hover:bg-secondary-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-bold text-lg">
                  <Send size={20} /> Gửi Ý Kiến
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
