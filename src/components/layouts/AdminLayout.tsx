import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Typography, Avatar, Dropdown, Space, Badge, Switch, Tooltip, message } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  ShopOutlined,
  TagOutlined,
  BarChartOutlined,
  SettingOutlined,
  BellOutlined,
  LogoutOutlined,
  SunOutlined,
  MoonOutlined,
  AppstoreOutlined,
  CrownOutlined,
  FileTextOutlined,
  BulbOutlined,
  MessageOutlined,
  NotificationOutlined,
  ProfileOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { MenuProps } from 'antd';
import { authService } from '../../services/auth/auth.service';
import type { User } from '../../services/auth/auth.service';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import ThemeSettings from '../common/ThemeSettings';
import logo from '../../assets/7nfashon.jpg';
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

type MenuItem = Required<MenuProps>['items'][number];

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { settings, isDark, updateTheme } = useTheme();
  const { t, language, setLanguage, languages } = useLanguage();

  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    authService.logout();
    message.success('Đăng xuất thành công!');
    navigate('/admin/login');
  };

  const menuItems: MenuItem[] = [
    {
      key: '/admin',
      icon: <DashboardOutlined />,
      label: t('nav.dashboard'),
    },
    {
      key: '/admin/analytics',
      icon: <BarChartOutlined />,
      label: t('nav.analytics'),
    },
    
    {
      key: '/admin/categories',
      icon: <AppstoreOutlined />,
      label: t('nav.categories'),
    },
    {
      key: '/admin/brands',
      icon: <CrownOutlined />,
      label: t('nav.brands'),
    },
    {
      key: '/admin/products',
      icon: <ShopOutlined />,
      label: t('nav.products'),
    },
    {
      key: '/admin/orders',
      icon: <ShoppingCartOutlined />,
      label: t('nav.orders'),
    },
    {
      key: '/admin/customers',
      icon: <UserOutlined />,
      label: t('nav.customers'),
    },
    {
      key: '/admin/posts',
      icon: <FileTextOutlined />,
      label: t('nav.posts'),
    },
    {
      key: '/admin/topics',
      icon: <BulbOutlined />,
      label: t('nav.topics'),
    },
    {
      key: '/admin/messages',
      icon: <MessageOutlined />,
      label: t('nav.messages'),
    },
    {
      key: '/admin/notifications',
      icon: <NotificationOutlined />,
      label: t('nav.notifications'),
    },
    {
      key: '/admin/profile',
      icon: <ProfileOutlined />,
      label: t('nav.profile'),
    },
    {
      key: '/admin/settings',
      icon: <SettingOutlined />,
      label: t('nav.settings'),
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: t('header.profile'),
      onClick: () => navigate('/admin/profile'),
      icon: <UserOutlined />,
    },
    {
      key: 'settings',
      label: t('header.settings'),
      onClick: () => setSettingsVisible(true),
      icon: <SettingOutlined />,
    },
    {
      key: 'theme-settings',
      label: t('settings.theme'),
      onClick: () => setSettingsVisible(true),
      icon: <GlobalOutlined />,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: t('header.logout'),
      onClick: handleLogout,
      icon: <LogoutOutlined />,
      danger: true,
    },
  ];

  // Modern, professional sidebar design
  const sidebarStyle = {
    background: isDark 
      ? 'linear-gradient(180deg, #0f172a 0%, #020617 100%)' 
      : 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
    borderRight: 'none',
    boxShadow: '4px 0 20px rgba(0, 0, 0, 0.15)',
    position: 'relative' as const,
    overflow: 'hidden' as const,
  };

  const headerStyle = {
    background: isDark ? '#0f172a' : '#ffffff',
    borderBottom: isDark ? '1px solid #1e293b' : '1px solid #e5e7eb',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
  };

  const contentStyle = {
    margin: settings.compactMode ? '16px' : '24px',
    padding: settings.compactMode ? '16px' : '24px',
    background: isDark ? '#1f2937' : '#ffffff',
    borderRadius: `${settings.borderRadius}px`,
    minHeight: 'calc(100vh - 112px)',
    boxShadow: isDark 
      ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
      : '0 1px 3px rgba(0, 0, 0, 0.1)',
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/admin':
        return 'Dashboard';
      case '/admin/products':
        return 'Quản lý Sản phẩm';
      case '/admin/orders':
        return 'Quản lý Đơn hàng';
      case '/admin/customers':
        return 'Quản lý Khách hàng';
      case '/admin/categories':
        return 'Quản lý Danh mục';
      case '/admin/brands':
        return 'Quản lý Thương hiệu';
      case '/admin/posts':
        return 'Quản lý Bài viết';
      case '/admin/topics':
        return 'Quản lý Chủ đề';
      case '/admin/messages':
        return 'Tin nhắn';
      case '/admin/notifications':
        return 'Thông báo';
      case '/admin/analytics':
        return 'Thống kê & Báo cáo';
      case '/admin/profile':
        return 'Thông tin Cá nhân';
      case '/admin/settings':
        return 'Cài đặt Hệ thống';
      default:
        return 'Dashboard';
    }
  };

  const getPageDescription = () => {
    switch (location.pathname) {
      case '/admin':
        return 'Tổng quan về hoạt động kinh doanh và chỉ số quan trọng';
      case '/admin/products':
        return 'Quản lý thông tin sản phẩm, kho hàng và danh mục';
      case '/admin/orders':
        return 'Theo dõi và xử lý đơn hàng từ khách hàng';
      case '/admin/customers':
        return 'Quản lý thông tin khách hàng và lịch sử mua hàng';
      case '/admin/categories':
        return 'Tổ chức và phân loại sản phẩm theo danh mục';
      case '/admin/brands':
        return 'Quản lý thương hiệu và nhà cung cấp sản phẩm';
      case '/admin/posts':
        return 'Quản lý bài viết, tin tức và nội dung marketing';
      case '/admin/topics':
        return 'Phân loại và quản lý chủ đề nội dung';
      case '/admin/messages':
        return 'Xem và phản hồi tin nhắn từ khách hàng';
      case '/admin/notifications':
        return 'Quản lý thông báo và cảnh báo hệ thống';
      case '/admin/analytics':
        return 'Phân tích dữ liệu bán hàng và hiệu suất kinh doanh';
      case '/admin/profile':
        return 'Quản lý thông tin tài khoản và bảo mật';
      case '/admin/settings':
        return 'Cấu hình hệ thống và tùy chỉnh giao diện';
      default:
        return 'Hệ thống quản trị Gr7 UTH';
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', background: isDark ? '#0f172a' : '#f9fafb' }}>
      {/* Enhanced Professional Sidebar */}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        style={sidebarStyle}
        width={280}
        collapsedWidth={80}
      >
        {/* Decorative overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at top right, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />
        
        {/* Floating particles effect */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            radial-gradient(circle at 80% 40%, rgba(147, 51, 234, 0.08) 1px, transparent 1px),
            radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 80px 80px, 120px 120px',
          animation: 'floatParticles 20s infinite linear',
          pointerEvents: 'none',
          zIndex: 1,
        }} />
        
        {/* Logo section */}
        <motion.div 
          style={{ 
            height: 80, 
            padding: collapsed ? '20px 15px' : '20px 24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            position: 'relative',
            zIndex: 2,
            background: 'rgba(255, 255, 255, 0.02)',
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {!collapsed ? (
            <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
              <img src={logo} alt="logo" style={{ width: 44, height: 44, borderRadius: '12px', marginRight: 16 }} />
              <div style={{ flex: 1 }}>
                <Title level={4} style={{ 
                  margin: 0, 
                  color: '#ffffff', 
                  fontWeight: '700',
                  fontSize: '18px',
                  letterSpacing: '0.5px',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                  GR7 UTH
                </Title>
                <Text style={{ 
                  color: 'rgba(255, 255, 255, 0.7)', 
                  fontSize: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase' as const
                }}>
                  Trang quản trị 
                </Text>
              </div>
            </div>
          ) : (
            <img src={logo} alt="logo" style={{ width: 44, height: 44, borderRadius: '12px', marginRight: 16 }} />
          )}
        </motion.div>

        {/* User info section (when expanded) */}
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              padding: '20px 24px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(255, 255, 255, 0.02)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Avatar 
                src={currentUser?.avatar || "../assets/default-avatar.png"} 
                size={42}
                style={{ 
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                }}
              />
              <div style={{ marginLeft: 12, flex: 1 }}>
                <div style={{ 
                  color: '#ffffff', 
                  fontSize: '14px', 
                  fontWeight: '600',
                  marginBottom: '2px'
                }}>
                  {currentUser?.name || 'Admin User'}
                </div>
                <div style={{ 
                  color: 'rgba(255, 255, 255, 0.6)', 
                  fontSize: '12px',
                  fontWeight: '400'
                }}>
                  {currentUser?.email || 'admin@gmail.com'}
                </div>
              </div>
            </div>
          </motion.div>
        )}

                 {/* Navigation Menu */}
         <div style={{ 
           padding: collapsed ? '20px 8px' : '24px 16px',
           position: 'relative',
           zIndex: 2,
           flex: 1,
           overflow: 'auto',
           display: 'flex',
           flexDirection: 'column'
         }}>
           <Menu
             mode="inline"
             selectedKeys={[location.pathname]}
             items={menuItems}
             onClick={handleMenuClick}
             style={{ 
               background: 'transparent',
               border: 'none',
               fontSize: '14px',
               flex: 1,
             }}
             theme="dark"
             inlineIndent={collapsed ? 0 : 20}
             className="custom-sidebar-menu"
           />
           
           {/* Footer section */}
           {!collapsed && (
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               style={{
                 marginTop: 'auto',
                 padding: '16px 8px',
                 borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                 textAlign: 'center',
               }}
             >
               <div style={{
                 color: 'rgba(255, 255, 255, 0.4)',
                 fontSize: '11px',
                 fontWeight: '500',
                 letterSpacing: '0.5px',
                 marginBottom: '4px'
               }}>
                 Dashboard Admin
               </div>
               <div style={{
                 color: 'rgba(255, 255, 255, 0.3)',
                 fontSize: '10px',
                 fontWeight: '400',
               }}>
                 © 2025 vanhaicoder
               </div>
             </motion.div>
           )}
         </div>
      </Sider>
      
      <Layout>
        {/* Header */}
        <Header style={headerStyle}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 40,
                height: 40,
                borderRadius: '6px',
                color: isDark ? '#d1d5db' : '#6b7280',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </div>
          
          <Space size="large">
            {/* Language Selector */}
            <Dropdown 
              menu={{
                items: languages.map(lang => ({
                  key: lang.code,
                  label: (
                    <Space>
                      <span style={{ fontSize: '16px' }}>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </Space>
                  ),
                  onClick: () => setLanguage(lang.code)
                })),
                selectedKeys: [language]
              }}
              placement="bottomRight"
            >
              <Button 
                type="text" 
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '6px',
                  color: isDark ? '#d1d5db' : '#6b7280',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}
              >
                {languages.find(lang => lang.code === language)?.flag}
              </Button>
            </Dropdown>
            
            {/* Theme toggle */}
            <Tooltip title={isDark ? t('header.lightMode') : t('header.darkMode')}>
              <Switch
                checked={isDark}
                onChange={(checked) => updateTheme({ mode: checked ? 'dark' : 'light' })}
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
                size="small"
              />
            </Tooltip>
            
            {/* Theme Settings Button */}
            <Tooltip title={t('nav.settings')}>
              <Button 
                type="text" 
                icon={<SettingOutlined />} 
                onClick={() => setSettingsVisible(true)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '6px',
                  color: isDark ? '#d1d5db' : '#6b7280',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </Tooltip>
            
            {/* Notifications */}
            <Badge count={3} size="small">
              <Button 
                type="text" 
                icon={<BellOutlined />} 
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '6px',
                  color: isDark ? '#d1d5db' : '#6b7280',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            </Badge>
            
            {/* User dropdown */}
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div style={{ cursor: 'pointer' }}>
                <Space style={{ 
                  padding: '6px 12px',
                  borderRadius: '6px',
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : '#f3f4f6',
                }}>
                  <Avatar 
                    src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=admin"} 
                    size={32}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <Text strong style={{ 
                      color: isDark ? 'white' : '#111827',
                      fontSize: '14px',
                      lineHeight: 1.2,
                    }}>
                      {currentUser?.name || 'Admin User'}
                    </Text>
                    <Text style={{ 
                      fontSize: '11px',
                      color: isDark ? '#9ca3af' : '#6b7280',
                      lineHeight: 1.2,
                    }}>
                      {currentUser?.email || 'admin@gmail.com'}
                    </Text>
                  </div>
                </Space>
              </div>
            </Dropdown>
          </Space>
        </Header>
        
        {/* Content */}
        <Content style={contentStyle}>
          {/* Page Header */}
          <div style={{ 
            marginBottom: settings.compactMode ? '24px' : '32px',
            paddingBottom: settings.compactMode ? '16px' : '24px',
            borderBottom: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
          }}>
            <Title level={2} style={{ 
              margin: 0, 
              color: isDark ? 'white' : '#111827',
              fontSize: settings.fontSize === 'small' ? '24px' : settings.fontSize === 'large' ? '32px' : '28px',
              fontWeight: '700',
              marginBottom: '8px',
            }}>
              {getPageTitle()}
            </Title>
            <Text style={{ 
              fontSize: settings.fontSize === 'small' ? '14px' : settings.fontSize === 'large' ? '18px' : '16px', 
              color: isDark ? '#9ca3af' : '#6b7280',
              lineHeight: 1.5,
            }}>
              {getPageDescription()}
            </Text>
          </div>
          
          <Outlet />
        </Content>
      </Layout>
      
      {/* Theme Settings Drawer */}
      <ThemeSettings 
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
    </Layout>
  );
};

export default AdminLayout; 