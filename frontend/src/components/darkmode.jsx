import { useEffect, useState } from 'react';

const DarkModeToggle = () => {
  // 1. Initialize state from localStorage or default to false
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // 2. Effect to apply the 'dark' class to <html> and save to localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition-colors duration-200"
      aria-label="Toggle Dark Mode"
    >
      {/* Sun/Moon Icon logic */}
      {darkMode ? '🌙' : '☀️'}
    </button>
  );
};

export default DarkModeToggle;
