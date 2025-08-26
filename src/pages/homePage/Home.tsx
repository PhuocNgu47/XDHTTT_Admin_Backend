import React from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  // Điều hướng tới trang bán hàng (Frontend)
  const goToStore = () => {
    window.location.href = 'https://link-to-your-ecommerce-site.com'; // Thay bằng URL của trang bán hàng
  };

  // Điều hướng tới Admin Dashboard
  const goToAdmin = () => {
    navigate('/admin');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-indigo-500 text-white p-4">
      <div className="text-4xl font-bold mb-8 text-center">Welcome to the Admin Portal</div>
      
      {/* Button to go to store */}
      <Button
        type="primary"
        size="large"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg mb-4"
        onClick={goToStore}
      >
        Go to Store
      </Button>

      {/* Button to go to Admin Dashboard */}
      <Button
        type="primary"
        size="large"
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg"
        onClick={goToAdmin}
      >
        Go to Admin Dashboard
      </Button>
    </div>
  );
};

export default Home;
