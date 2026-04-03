import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Shield, Palette } from 'lucide-react';
import { useAuth } from '../hooks/useBooking';

const SettingsPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Hồ Sơ Của Tôi', icon: User },
    { id: 'security', label: 'Bảo Mật', icon: Lock },
    { id: 'notifications', label: 'Thông Báo', icon: Bell },
    { id: 'appearance', label: 'Giao Diện', icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 pt-8 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Cài Đặt</h1>
          <p className="text-slate-500 mt-1">Quản lý tài khoản và tùy chọn cá nhân</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                  activeTab === tab.id 
                    ? 'bg-secondary-600 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-white hover:shadow-sm'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Nội dung Cài đặt */}
          <div className="md:col-span-3">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl p-8"
            >
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <User className="text-secondary-600" /> Cập Nhật Hồ Sơ
                  </h2>
                  <div className="flex items-center gap-6 mb-8">
                    <img src={user?.avatar || 'https://via.placeholder.com/150'} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-white shadow-lg" />
                    <div>
                      <button className="px-4 py-2 bg-slate-100 font-medium text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">Đổi ảnh đại diện</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Họ và Tên</label>
                      <input type="text" defaultValue={user?.name} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" defaultValue={user?.email} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                  </div>
                  <button className="mt-8 px-8 py-3 bg-secondary-600 text-white rounded-xl font-bold shadow-lg hover:bg-secondary-700 hover:shadow-xl transition-all">
                    Lưu Thay Đổi
                  </button>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Shield className="text-secondary-600" /> Đổi Mật Khẩu
                  </h2>
                  <div className="space-y-6 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu hiện tại</label>
                      <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu mới</label>
                      <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                  </div>
                  <button className="mt-8 px-8 py-3 bg-slate-800 text-white rounded-xl font-bold shadow-lg hover:bg-slate-900 transition-all">
                    Cập Nhật Mật Khẩu
                  </button>
                </div>
              )}

              {(activeTab === 'notifications' || activeTab === 'appearance') && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Palette size={32} className="text-slate-400" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Tính năng đang phát triển</h3>
                  <p className="text-slate-500 mt-2">Chúng tôi sẽ sớm mang đến các tuỳ chọn tuỳ biến cho bạn ở bản cập nhật tới!</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SettingsPage;
