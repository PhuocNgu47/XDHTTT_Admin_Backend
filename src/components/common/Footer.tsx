import React from 'react';
import { Space, Typography } from 'antd';
import { HeartFilled } from '@ant-design/icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white py-6 mt-8 shadow-lg">
      <div className="container mx-auto text-center">
        <Space direction="vertical" size="middle">
          <Typography.Text className="text-lg font-semibold"> My Website</Typography.Text>
          <Typography.Text className="text-sm">
            Made with <HeartFilled style={{ color: '#ef4444' }} />Gr7
          </Typography.Text>
        </Space>
      </div>
    </footer>
  );
};

export default Footer;
