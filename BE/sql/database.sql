-- 1. Sử dụng Database (đảm bảo Database phong_luxury_hotel đã được tạo)
USE [phong_luxury_hotel];
GO

-- 2. Tạo bảng Rooms (Phòng)
IF OBJECT_ID('Rooms', 'U') IS NOT NULL DROP TABLE Rooms;
CREATE TABLE Rooms (
    id VARCHAR(50) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(18,2) NOT NULL,
    area INT NOT NULL,
    bedType NVARCHAR(50),
    maxGuests INT NOT NULL,
    image NVARCHAR(MAX),
    -- Lưu mảng ảnh dưới dạng JSON string để cho tiện React map
    images NVARCHAR(MAX), 
    description NVARCHAR(MAX),
    -- Lưu tiện nghi dưới dạng JSON string hoặc chuỗi ngăn cách bằng phẩy
    amenities NVARCHAR(MAX),
    features NVARCHAR(MAX),
    checkInTime VARCHAR(10) DEFAULT '14:00',
    checkOutTime VARCHAR(10) DEFAULT '11:00',
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE()
);
GO

-- 3. Tạo bảng Bookings (Đặt phòng)
IF OBJECT_ID('Bookings', 'U') IS NOT NULL DROP TABLE Bookings;
CREATE TABLE Bookings (
    id INT IDENTITY(1,1) PRIMARY KEY,
    roomId VARCHAR(50) NOT NULL,
    customerName NVARCHAR(100) NOT NULL,
    customerEmail VARCHAR(100),
    customerPhone VARCHAR(20),
    checkInDate DATETIME NOT NULL,
    checkOutDate DATETIME NOT NULL,
    status VARCHAR(50) DEFAULT 'confirmed', -- confirmed, cancelled
    totalAmount DECIMAL(18,2),
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Bookings_Rooms FOREIGN KEY (roomId) REFERENCES Rooms(id)
);
GO

-- 4. Chèn dữ liệu mẫu cho Rooms (giống mock.js ở Frontend)
INSERT INTO Rooms (id, name, category, price, area, bedType, maxGuests, image, images, description, amenities, features)
VALUES 
('room-001', N'Deluxe Room', 'deluxe', 1500000, 35, 'King Size', 2, 
 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]',
 N'Phòng Deluxe thoáng mát với tầm nhìn thành phố tuyệt đẹp. Trang bị đầy đủ tiện nghi hiện đại.',
 '["wifi", "tv", "ac", "mini-bar", "safe", "bathroom-amenities"]',
 '["Tầm nhìn thành phố", "Ban công riêng"]'
),
('room-002', N'Suite Room', 'suite', 2500000, 55, 'King Size + Sofa', 3,
 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]',
 N'Suite cao cấp với phòng ngủ riêng và phòng khách. Nội thất sang trọng, dịch vụ 5 sao.',
 '["wifi", "tv", "ac", "mini-bar", "safe", "bathroom-amenities", "jacuzzi", "work-desk"]',
 '["Phòng ngủ riêng", "Phòng khách", "Bồn tắm riêng", "Vòi sen mưa", "Nước nóng lạnh", "Máy sấy tóc"]'
),
('room-003', N'Presidential Suite', 'presidential', 5000000, 100, 'King Size + Multiple', 4,
 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]',
 N'Phòng Tổng thống hạng nhất với view biển panorama. Dịch vụ butler personal, tiện ích vô cùng sang trọng.',
 '["wifi", "tv", "ac", "mini-bar", "safe", "bathroom-amenities", "jacuzzi", "work-desk", "butler-service", "breakfast"]',
 '["Multiple phòng ngủ", "Phòng khách rộng", "Bồn tắm riêng tư", "Vòi sen mưa sang trọng", "Thang máy riêng", "Dịch vụ Butler 24/7"]'
),
('room-004', N'Standard Room', 'standard', 900000, 28, 'Double', 2,
 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]',
 N'Phòng Standard sạch sẽ, thoáng mát với đầy đủ tiện nghi cơ bản.',
 '["wifi", "tv", "ac", "bathroom-amenities"]',
 '["Phòng tắm hiện đại", "WiFi miễn phí", "Điều hòa không khí", "TV Plasma"]'
),
('room-005', N'Family Room', 'family', 2000000, 50, 'Double + Twin', 4,
 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]',
 N'Phòng Family rộng rãi, thích hợp cho người lớn và trẻ em. Tiện ích đầy đủ.',
 '["wifi", "tv", "ac", "mini-bar", "safe", "bathroom-amenities", "kids-amenities"]',
 '["2 phòng ngủ", "Phòng khách", "Bồn tắm với vòi sen", "Đạp xe trẻ em", "WiFi tốc độ cao"]'
);
GO
