import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Dumbbell, Waves, Wind } from 'lucide-react';

const ServicesPage = () => {
  const facilities = [
    {
      id: 1, 
      title: 'Hồ Bơi Vô Cực Khách Sạn',
      desc: 'Tận hưởng khoảnh khắc hoàng hôn tuyệt đẹp tại hồ bơi nằm ở tầng cao nhất với cocktail mát lạnh.',
      icon: Waves,
      img: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2, 
      title: 'Nhà Hàng Ẩm Thực Á-Âu',
      desc: 'Thực đơn chuẩn sao Michelin do các vị bếp trưởng hàng đầu khu vực trực tiếp chế biến và biểu diễn.',
      icon: Coffee,
      img: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3, 
      title: 'Phòng Gym Kỹ Thuật Số',
      desc: 'Trang thiết bị TechnoGym siêu đỉnh, cho phép đồng bộ sức khoẻ 24/7 qua smartwatch của bạn.',
      icon: Dumbbell,
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4, 
      title: 'Spa Trị Liệu & Thiền Đình',
      desc: 'Trị liệu tinh thần và thư giãn tuyệt đa với liệu trình đá nóng, kết hợp Massage Thụy Điển cổ điển.',
      icon: Wind,
      img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-primary-900 mb-4 tracking-tight">
            Tiện Ích Nghỉ Dưỡng
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-slate-500">
            Trải nghiệm các đặc quyền giải trí & chăm sóc sức khoẻ hàng đầu chỉ dành riêng cho khách lưu trú của Phong Luxury.
          </motion.p>
        </div>

        <div className="space-y-20">
          {facilities.map((fac, idx) => (
            <div key={fac.id} className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2"
              >
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-secondary-900/20 group-hover:bg-transparent transition-all duration-500 z-10" />
                  <img src={fac.img} alt={fac.title} className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 space-y-4"
              >
                <div className="inline-flex p-4 rounded-full bg-secondary-50 text-secondary-600 mb-2">
                  <fac.icon size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">{fac.title}</h2>
                <div className="w-12 h-1 bg-secondary-500 rounded-full"></div>
                <p className="text-lg text-slate-600 leading-relaxed pt-2">
                  {fac.desc}
                </p>
                <button className="mt-8 px-6 py-2.5 bg-primary-900 text-white rounded-xl shadow hover:bg-primary-800 transition-colors">
                  Khám phá thêm
                </button>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;
