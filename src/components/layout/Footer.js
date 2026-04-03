import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-secondary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Phong</h3>
                <p className="text-xs text-secondary-400">Luxury Hotel</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Khách sạn 5 sao với dịch vụ hàng đầu và tiện ích sang trọng.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-secondary-400">Liên Kết Nhanh</h4>
            <ul className="space-y-2">
              {['Trang Chủ', 'Phòng & Suites', 'Dịch Vụ', 'Blog', 'Liên Hệ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-secondary-400">Dịch Vụ</h4>
            <ul className="space-y-2">
              {['Hồ Bơi', 'Spa & Massage', 'Gym', 'Nhà Hàng', 'Phòng Hội Nghị'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-secondary-400">Liên Hệ</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 text-secondary-400 mt-0.5" />
                <p className="text-gray-400 text-sm">123 Đường Luxury, Thành phố, 10000</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-secondary-400" />
                <a href="tel:+84123456789" className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                  +84 (0) 123 456 789
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-secondary-400" />
                <a href="mailto:info@phong.hotel" className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                  info@phong.hotel
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; 2024 Phong Luxury Hotel. Bảo lưu mọi quyền.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary-400 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
