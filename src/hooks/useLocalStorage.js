import { useState, useEffect } from 'react';

/**
 * Custom hook để lưu và lấy dữ liệu từ localStorage
 * @param {string} key - Tên key trong localStorage
 * @param {*} initialValue - Giá trị mặc định
 * @returns {[*, Function]} - [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  // State để lưu giá trị hiện tại
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Kiểm tra localStorage có giá trị không
      const item = window.localStorage.getItem(key);
      if (item) {
        return JSON.parse(item);
      }
      return initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Hàm cập nhật giá trị
  const setValue = (value) => {
    try {
      // Cho phép value là function (giống như useState)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      // Lưu state
      setStoredValue(valueToStore);

      // Lưu vào localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
