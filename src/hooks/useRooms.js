import { useState, useEffect } from 'react';

export const useRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/rooms');
        if (!res.ok) throw new Error('Không thể tải phòng');
        const data = await res.json();
        
        // Cần map lại vì Database gốc không có mảng JSON
        const normalizedData = data.map(room => ({
          ...room,
          images: room.image ? [room.image] : ['https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'],
          amenities: [],
          features: ['Miễn phí Wi-Fi', 'Điều hòa', 'Mini bar']
        }));

        setRooms(normalizedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  return { rooms, loading, error };
};
