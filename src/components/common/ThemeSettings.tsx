import React, { useState } from 'react';
import { 
  Drawer, 
  Button, 
  Space, 
  Divider, 
  Switch, 
  Select, 
  Slider, 
  Typography, 
  Row, 
  Col,
  Card,
  Tooltip
} from 'antd';
import { 
  SettingOutlined, 
  SunOutlined, 
  MoonOutlined, 
  FontSizeOutlined,
  ThunderboltOutlined,
  CompressOutlined,
  EyeOutlined,
  BorderOutlined,
  GlobalOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ThemeMode, FontSize, AnimationSpeed } from '../../contexts/ThemeContext';

const { Title, Text } = Typography;
const { Option } = Select;

interface ThemeSettingsProps {
  visible: boolean;
  onClose: () => void;
}

const ThemeSettings: React.FC<ThemeSettingsProps> = ({ visible, onClose }) => {
  const { settings, updateTheme, resetTheme, isDark } = useTheme();
  const { language, setLanguage, t, languages } = useLanguage();

  const themeOptions = [
    { value: 'light', label: t('settings.theme') + ' - Light', icon: <SunOutlined /> },
    { value: 'dark', label: t('settings.theme') + ' - Dark', icon: <MoonOutlined /> },
    { value: 'auto', label: t('settings.theme') + ' - Auto', icon: <SettingOutlined /> },
  ];

  const fontSizeOptions = [
    { value: 'small', label: 'Small (12px)' },
    { value: 'medium', label: 'Medium (14px)' },
    { value: 'large', label: 'Large (16px)' },
  ];

  const animationOptions = [
    { value: 'disabled', label: 'Disabled' },
    { value: 'slow', label: 'Slow' },
    { value: 'normal', label: 'Normal' },
    { value: 'fast', label: 'Fast' },
  ];

  return (
    <Drawer
      title={
        <Space align="center">
          <SettingOutlined style={{ color: '#3b82f6' }} />
          <span>{t('nav.settings')}</span>
        </Space>
      }
      placement="right"
      onClose={onClose}
      open={visible}
      width={400}
      styles={{
        body: { padding: '24px', background: isDark ? '#1f2937' : '#ffffff' }
      }}
      extra={
        <Tooltip title="Reset to defaults">
          <Button 
            type="text" 
            icon={<ReloadOutlined />} 
            onClick={resetTheme}
            style={{ color: '#6b7280' }}
          />
        </Tooltip>
      }
    >
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          
          {/* Language Settings */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GlobalOutlined style={{ color: '#3b82f6', fontSize: '16px' }} />
                <Title level={5} style={{ margin: 0 }}>
                  {t('settings.language')}
                </Title>
              </div>
              
              <Select
                value={language}
                onChange={setLanguage}
                style={{ width: '100%' }}
                size="large"
              >
                {languages.map(lang => (
                  <Option key={lang.code} value={lang.code}>
                    <Space>
                      <span style={{ fontSize: '16px' }}>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </Space>
                  </Option>
                ))}
              </Select>
            </Space>
          </Card>

          {/* Theme Mode */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isDark ? <MoonOutlined style={{ color: '#3b82f6' }} /> : <SunOutlined style={{ color: '#3b82f6' }} />}
                <Title level={5} style={{ margin: 0 }}>
                  {t('settings.theme')}
                </Title>
              </div>
              
              <Select
                value={settings.mode}
                onChange={(value: ThemeMode) => updateTheme({ mode: value })}
                style={{ width: '100%' }}
                size="large"
              >
                {themeOptions.map(option => (
                  <Option key={option.value} value={option.value}>
                    <Space>
                      {option.icon}
                      <span>{option.label}</span>
                    </Space>
                  </Option>
                ))}
              </Select>
            </Space>
          </Card>

          {/* Font Size */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FontSizeOutlined style={{ color: '#3b82f6' }} />
                <Title level={5} style={{ margin: 0 }}>
                  {t('settings.fontSize')}
                </Title>
              </div>
              
              <Select
                value={settings.fontSize}
                onChange={(value: FontSize) => updateTheme({ fontSize: value })}
                style={{ width: '100%' }}
                size="large"
              >
                {fontSizeOptions.map(option => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </Space>
          </Card>

          {/* Animation Speed */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ThunderboltOutlined style={{ color: '#3b82f6' }} />
                <Title level={5} style={{ margin: 0 }}>
                  {t('settings.animation')}
                </Title>
              </div>
              
              <Select
                value={settings.animationSpeed}
                onChange={(value: AnimationSpeed) => updateTheme({ animationSpeed: value })}
                style={{ width: '100%' }}
                size="large"
              >
                {animationOptions.map(option => (
                  <Option key={option.value} value={option.value}>
                    {option.label}
                  </Option>
                ))}
              </Select>
            </Space>
          </Card>

          {/* Border Radius */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BorderOutlined style={{ color: '#3b82f6' }} />
                <Title level={5} style={{ margin: 0 }}>
                  {t('settings.borderRadius')} ({settings.borderRadius}px)
                </Title>
              </div>
              
              <Slider
                min={0}
                max={20}
                value={settings.borderRadius}
                onChange={(value) => updateTheme({ borderRadius: value })}
                marks={{
                  0: '0',
                  4: '4',
                  8: '8',
                  12: '12',
                  16: '16',
                  20: '20'
                }}
                step={2}
              />
            </Space>
          </Card>

          {/* Toggle Settings */}
          <Card size="small" style={{ borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Title level={5} style={{ margin: 0 }}>
                Advanced Options
              </Title>
              
              <Row gutter={[0, 16]}>
                <Col span={24}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space>
                      <CompressOutlined style={{ color: '#6b7280' }} />
                      <span>{t('settings.compact')}</span>
                    </Space>
                    <Switch
                      checked={settings.compactMode}
                      onChange={(checked) => updateTheme({ compactMode: checked })}
                      size="small"
                    />
                  </div>
                </Col>
                
                <Col span={24}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space>
                      <EyeOutlined style={{ color: '#6b7280' }} />
                      <span>{t('settings.highContrast')}</span>
                    </Space>
                    <Switch
                      checked={settings.highContrast}
                      onChange={(checked) => updateTheme({ highContrast: checked })}
                      size="small"
                    />
                  </div>
                </Col>
              </Row>
            </Space>
          </Card>

          {/* Preview Section */}
          <Card size="small" style={{ borderRadius: '12px', background: isDark ? '#374151' : '#f8fafc' }}>
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <Title level={5} style={{ margin: 0 }}>
                Preview
              </Title>
              <div style={{
                padding: '12px',
                borderRadius: `${settings.borderRadius}px`,
                background: isDark ? '#1f2937' : '#ffffff',
                border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}`,
                fontSize: settings.fontSize === 'small' ? '12px' : settings.fontSize === 'large' ? '16px' : '14px',
                transition: settings.animationSpeed === 'disabled' ? 'none' : `all ${settings.animationSpeed === 'fast' ? '0.15s' : settings.animationSpeed === 'slow' ? '0.6s' : '0.3s'} ease`
              }}>
                <Text>Sample text with current settings</Text>
                <br />
                <Button 
                  type="primary" 
                  size="small" 
                  style={{ 
                    marginTop: '8px',
                    borderRadius: `${settings.borderRadius}px`
                  }}
                >
                  Sample Button
                </Button>
              </div>
            </Space>
          </Card>

        </Space>
      </motion.div>
    </Drawer>
  );
};

export default ThemeSettings; 