import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import SearchBar from '../components/common/SearchBar';
import RoomCard from '../components/common/RoomCard';
import { useRooms } from '../hooks/useRooms';
import { services, testimonials } from '../data/mock';
import * as icons from 'lucide-react';

const HomePage = () => {
  const { rooms, loading } = useRooms();
  const featuredRooms = rooms.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-96 md:h-screen md:max-h-[600px] bg-cover bg-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&h=900&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative h-full flex flex-col items-center justify-center px-4 text-center"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            ThanhBinh Luxury Hotel
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-white mb-12 max-w-2xl"
          >
            Trải nghiệm sang trọng với dịch vụ đẳng cấp thế giới
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-4xl brightness-110"
          >
            <SearchBar />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary-900 mb-4">
              Phòng Nổi Bật
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Khám phá bộ sưu tập phòng cao cấp được yêu thích nhất của chúng tôi
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {loading ? (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-gray-500">Đang tải phòng...</div>
            ) : featuredRooms.length > 0 ? (
              featuredRooms.map(room => (
                <RoomCard key={room.id} room={room} />
              ))
            ) : (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-gray-500">Không có phòng nào.</div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary-900 mb-4">
              Dịch Vụ & Tiện Ích
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Thưởng thức các tiện ích cao cấp và dịch vụ chuyên nghiệp
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              // Get the icon component
              const IconComponent = icons[service.icon];

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-gradient-to-br from-white to-primary-50 rounded-lg p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  <div
                    className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: service.color + '20' }}
                  >
                    {IconComponent ? (
                      <IconComponent size={32} style={{ color: service.color }} />
                    ) : (
                      <div className="w-8 h-8" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-secondary-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary-900 to-dark-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Đánh Giá Từ Khách Hàng
            </h2>
            <p className="text-secondary-400 max-w-2xl mx-auto">
              Cảm nhận từ những vị khách quý của chúng tôi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur rounded-lg p-6 border border-white/20"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-secondary-300">{testimonial.title}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-secondary-400 text-secondary-400"
                    />
                  ))}
                </div>

                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-primary-900 mb-4">
              Sẵn Sàng Trải Nghiệm Sang Trọng?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Đặt phòng ngay hôm nay và nhận ưu đãi đặc biệt từ Phong Luxury Hotel
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/rooms"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-lg hover:shadow-lg transition-all font-bold text-lg"
            >
              Khám Phá Phòng của Chúng Tôi
              <ChevronRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
