import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, User } from 'lucide-react';

const BlogPage = () => {
  const posts = [
    {
      id: 1, 
      title: 'Khám Phá Thiên Đường Nghỉ Dưỡng Bật Nhất Châu Á', 
      excerpt: 'Cùng chúng tôi lướt qua các khu vườn thượng uyển và quy mô ẩm thực khổng lồ trong khách sạn...',
      author: 'Admin', date: '21 Tháng 10, 2026',
      img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80',
      category: 'Du lịch'
    },
    {
      id: 2, 
      title: 'Top 5 Thức Uống Detox Giải Nhiệt Mùa Hè', 
      excerpt: 'Học ngay công thức siêu cấp từ Head Bartender tại quầy Bar lớn nhất, giải nhiệt ngay...',
      author: 'Chef Lê', date: '15 Tháng 09, 2026',
      img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
      category: 'Ẩm thực'
    },
    {
      id: 3, 
      title: 'Bí Kíp Chụp Ảnh Sống Ảo Siêu Đẹp Ở Khách Sạn', 
      excerpt: 'Chỉ cần góc mặt và chiếc smartphone, 10 khung hình này sẽ cho bạn triệu lượt thích.',
      author: 'Anna Photo', date: '02 Tháng 09, 2026',
      img: 'https://images.unsplash.com/photo-1522792065601-5e6eaf661bf9?auto=format&fit=crop&w=600&q=80',
      category: 'Mẹo'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Tin Tức & Cẩm Nang
          </motion.h1>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg hover:text-slate-600 transition-colors">
            Cập nhật xu hướng nghỉ dưỡng và những câu chuyện làm nghề thú vị đằng sau cách phục vụ 5 sao.
          </p>
        </div>

        {/* Lưới Masonry Fake */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article 
              key={post.id} 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden group">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold text-secondary-600 uppercase tracking-wider rounded-full">
                  {post.category}
                </div>
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs font-medium text-gray-400 mb-3">
                  <div className="flex items-center gap-1"><User size={14}/> {post.author}</div>
                  <div className="flex items-center gap-1"><Calendar size={14}/> {post.date}</div>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 leading-tight mb-3 line-clamp-2 hover:text-secondary-600 transition-colors cursor-pointer">
                  {post.title}
                </h2>
                <p className="text-slate-600 line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="flex items-center text-secondary-600 font-semibold text-sm hover:text-secondary-700 transition-colors group">
                    ĐỌC TIẾP <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BlogPage;
