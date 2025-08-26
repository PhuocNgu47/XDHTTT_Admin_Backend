import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Form, Input, Button, message, Card, Typography, Space, Divider } from 'antd';
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { authService } from '../../services/auth/auth.service';
import { useLanguage } from '../../contexts/LanguageContext';
import type { LoginRequest } from '../../services/auth/auth.service';
import logo from '../../assets/7nfashon.jpg';

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  // Định nghĩa kiểu cho location.state
  interface LocationState {
    from?: {
      pathname: string;
    };
  }

  const { from } = (location.state as LocationState) || {};

  useEffect(() => {
    if (authService.isAuthenticated()) {
      const destination = from?.pathname || '/admin';
      navigate(destination, { replace: true });
    }
  }, [navigate, location, from]);

  const onFinish = async (values: LoginRequest) => {
    setLoading(true);
    try {
      await authService.login(values);
      message.success(t('login.success'));
      const destination = from?.pathname || '/admin';
      navigate(destination, { replace: true });
    } catch (error) {
      message.error(error instanceof Error ? error.message : t('login.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl border-0">
          {/* Thêm Title ở đây */}
          <div className="text-center mb-8">
            <Title level={2}>{t('login.title')}</Title> {/* Hiển thị tiêu đề với Typography Title */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 0.8,
                type: 'spring',
                stiffness: 200,
                delay: 0.2,
              }}
              className="flex justify-center mb-4"
            >
              <div className="relative">
                <img
                  src={logo}
                  alt="Gr7"
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '16px',
                    objectFit: 'cover',
                    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
                    border: '2px solid rgba(59, 130, 246, 0.2)',
                    display: 'block',
                  }}
                />
              </div>
            </motion.div>
            <Text type="secondary" style={{ fontSize: '14px', color: '#6b7280' }}>
              {t('login.subtitle')}
            </Text>
          </div>

          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="email"
              label={t('login.email')}
              rules={[
                { required: true, message: t('login.validation.email.required') },
                { type: 'email', message: t('login.validation.email.invalid') },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="admin@7nf"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={t('login.password')}
              rules={[
                { required: true, message: t('login.validation.password.required') },
                { min: 6, message: t('login.validation.password.min') },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder={t('login.password')}
                className="rounded-lg"
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>

            <Form.Item className="mb-6">
              <Button
                type="primary"
                htmlType="submit"
                className="w-full h-12 rounded-lg bg-blue-500 hover:bg-blue-600 border-0 text-lg font-medium"
                loading={loading}
              >
                {loading ? t('login.loading') : t('login.button')}
              </Button>
            </Form.Item>
          </Form>

          <Divider />

          <div className="bg-gray-50 rounded-lg p-4">
            <Text strong className="block mb-2">{t('login.demo.title')}</Text>
            <Space direction="vertical" size="small" className="w-full">
              <Text copyable className="text-sm">
                <strong>{t('login.demo.email')}</strong> admin@gmail.com
              </Text>
              <Text copyable className="text-sm">
                <strong>{t('login.demo.password')}</strong> admin123
              </Text>
            </Space>
          </div>
        </Card>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6"
        >
          <Text type="secondary" className="text-sm">
            {t('common.copyright')}
          </Text>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
