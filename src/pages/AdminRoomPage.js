import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Users, DollarSign, Plus, Edit, Trash2, X 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../utils/dateUtils';
import { useBooking } from '../hooks/useBooking';

const AdminRoomPage = () => {
  const { bookings } = useBooking(); // Lấy số liệu bookings giả lập từ ngữ cảnh
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentRoom, setCurrentRoom] = useState({
    id: '', name: '', category: 'standard', price: '', 
    area: '', bedType: '', maxGuests: '', image: '', description: ''
  });

  // Fetch rooms từ Backend
  const fetchRooms = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/rooms');
      const data = await res.json();
      setRooms(data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách phòng:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Tổng quan (Thống kê)
  const totalRevenue = bookings?.reduce((sum, b) => sum + (b.totalAmount || 0), 0) || 12500000; 
  const activeBookings = bookings?.filter(b => b.status !== 'cancelled').length || 15;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentRoom(prev => ({ ...prev, [name]: value }));
  };

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrentRoom({
      id: `room-${Date.now()}`, 
      name: '', category: 'standard', price: '', 
      area: '', bedType: '', maxGuests: '', image: '', description: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (room) => {
    setIsEditMode(true);
    setCurrentRoom(room);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSaveRoom = async (e) => {
    e.preventDefault();
    try {
      const url = isEditMode 
        ? `http://localhost:5000/api/rooms/${currentRoom.id}`
        : 'http://localhost:5000/api/rooms';
      
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentRoom)
      });

      if (res.ok) {
        alert(isEditMode ? 'Cập nhật thành công!' : 'Thêm phòng thành công!');
        fetchRooms();
        closeModal();
      } else {
        alert('Có lỗi xảy ra, vui lòng thử lại.');
      }
    } catch (error) {
      console.error('Lỗi lưu phòng:', error);
    }
  };

  const handleDeleteRoom = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phòng này?')) {
      try {
        const res = await fetch(`http://localhost:5000/api/rooms/${id}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          alert('Xóa thành công!');
          fetchRooms();
        } else {
          alert('Không thể xóa phòng, có thể phòng đang có khách đặt.');
        }
      } catch (error) {
        console.error('Lỗi khi xóa:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tiêu đề & Nút Thêm */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Quản Lý Phòng</h1>
            <p className="text-slate-500 mt-1">Quản lý danh sách phòng, giá cả và thông tin chi tiết</p>
          </div>
          <button 
            onClick={openAddModal}
            className="flex items-center gap-2 bg-gradient-to-r from-secondary-600 to-secondary-500 hover:from-secondary-700 hover:to-secondary-600 text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
          >
            <Plus size={20} />
            Thêm Phòng Mới
          </button>
        </div>

        {/* Tổng quan (Thống kê) - Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            icon={<Building2 className="text-blue-500" size={28} />}
            label="Tổng Số Phòng"
            value={rooms.length || 0}
            color="bg-blue-50/50"
          />
          <StatCard 
            icon={<Users className="text-green-500" size={28} />}
            label="Phòng Đang Được Đặt"
            value={activeBookings}
            color="bg-green-50/50"
          />
          <StatCard 
            icon={<DollarSign className="text-amber-500" size={28} />}
            label="Thu Nhập Ước Tính"
            value={formatCurrency(totalRevenue)}
            color="bg-amber-50/50"
          />
        </div>

        {/* Biểu Đồ Doanh Thu (Recharts) */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/40 overflow-hidden mb-8 p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <DollarSign className="text-secondary-600" size={20}/>
            Biểu đồ Doanh Thu Ước Tính (7 Ngày)
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[
                  { name: 'T2', total: 1200000 },
                  { name: 'T3', total: 2500000 },
                  { name: 'T4', total: 1800000 },
                  { name: 'T5', total: 4000000 },
                  { name: 'T6', total: 3200000 },
                  { name: 'T7', total: 6800000 },
                  { name: 'CN', total: 5500000 },
                ]}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value / 1000000}M`}
                />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), 'Doanh thu']}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                />
                <Area type="monotone" dataKey="total" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bảng Dữ Liệu */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/40 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/50">
            <h2 className="text-lg font-bold text-slate-800">Danh Sách Sản Phẩm (Phòng)</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-sm">
                  <th className="py-4 px-6 font-semibold border-b border-gray-100">Hình ảnh</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-100">Tên Phòng</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-100">Loại</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-100">Giá / Đêm</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-100 text-center">Khách Tối Đa</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-100 text-right">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-10 text-gray-500">Đang tải dữ liệu...</td></tr>
                ) : rooms.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-10 text-gray-500">Chưa có phòng nào.</td></tr>
                ) : (
                  rooms.map((room) => (
                    <motion.tr 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      key={room.id} 
                      className="border-b border-gray-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="py-3 px-6">
                        <img src={room.image || 'https://via.placeholder.com/150'} alt={room.name} className="w-16 h-12 object-cover rounded-lg shadow-sm" />
                      </td>
                      <td className="py-3 px-6 font-medium text-slate-800">{room.name}</td>
                      <td className="py-3 px-6">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold uppercase tracking-wider">
                          {room.category}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-secondary-600 font-bold">{formatCurrency(room.price)}</td>
                      <td className="py-3 px-6 text-center text-slate-600">{room.maxGuests}</td>
                      <td className="py-3 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => openEditModal(room)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Sửa"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteRoom(room.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Thêm/Sửa Phòng */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                onClick={closeModal}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-xl font-bold text-slate-800">
                    {isEditMode ? 'Cập Nhật Phòng' : 'Thêm Phòng Mới'}
                  </h3>
                  <button onClick={closeModal} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
                
                <form onSubmit={handleSaveRoom} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 object-cover">
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mã Phòng (ID)</label>
                      <input required type="text" name="id" value={currentRoom.id} onChange={handleInputChange} disabled={isEditMode} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="VD: room-001" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tên Phòng</label>
                      <input required type="text" name="name" value={currentRoom.name} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Loại Phòng (Category)</label>
                      <select name="category" value={currentRoom.category} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none">
                        <option value="standard">Standard</option>
                        <option value="deluxe">Deluxe</option>
                        <option value="suite">Suite</option>
                        <option value="presidential">Presidential</option>
                        <option value="family">Family</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Giá / Đêm (VNĐ)</label>
                      <input required type="number" name="price" value={currentRoom.price} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Khách Tối Đa</label>
                      <input required type="number" name="maxGuests" value={currentRoom.maxGuests} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Diện Tích (m2)</label>
                      <input required type="number" name="area" value={currentRoom.area} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Loại Giường</label>
                      <input required type="text" name="bedType" value={currentRoom.bedType} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="VD: King Size" />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Đường Dẫn Ảnh (URL)</label>
                      <input required type="text" name="image" value={currentRoom.image} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" placeholder="https://..." />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mô Tả</label>
                      <textarea required name="description" value={currentRoom.description} onChange={handleInputChange} rows="3" className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary-500 outline-none" />
                    </div>
                  </div>
                  
                  <div className="mt-8 flex justify-end gap-3">
                    <button type="button" onClick={closeModal} className="px-6 py-2.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-medium">Hủy bỏ</button>
                    <button type="submit" className="px-6 py-2.5 text-white bg-secondary-600 hover:bg-secondary-700 rounded-xl transition-colors font-medium shadow-lg hover:shadow-xl">
                      {isEditMode ? 'Lưu Thay Đổi' : 'Thêm Phòng'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

// Component thẻ thống kê
const StatCard = ({ icon, label, value, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`p-6 rounded-3xl border border-white/60 bg-white/60 backdrop-blur-xl shadow-lg flex items-center gap-5`}
  >
    <div className={`p-4 rounded-2xl ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      <h3 className="text-3xl font-extrabold text-slate-800 mt-1">{value}</h3>
    </div>
  </motion.div>
);

export default AdminRoomPage;
