import React, { useState } from 'react';
import {
  Table,
  Button,
  Space,
  Typography,
  Tag,
  Image,
  Card,
  Input,
  Select,
  Row,
  Col,
  Modal,
  Form,
  InputNumber,
  Upload,
  message,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Option } = Select;

interface Product {
  key: string;
  id: string;
  name: string;
  category: string;
  price: number;
  salePrice?: number;
  stock: number;
  status: 'active' | 'inactive' | 'out_of_stock';
  image: string;
  description: string;
  createdAt: string;
}

// ===== MOCK DATA: LAPTOP =====
const mockProducts: Product[] = [
  {
    key: '1',
    id: 'PRD-001',
    name: 'Dell XPS 13 (9315) i7/16GB/512GB',
    category: 'Ultrabook',
    price: 34990000,
    salePrice: 31990000,
    stock: 25,
    status: 'active',
    image: 'https://via.placeholder.com/100x100?text=Dell+XPS+13',
    description: 'Ultrabook mỏng nhẹ, màn 13.4" FHD+, vỏ nhôm, pin tốt cho công việc văn phòng.',
    createdAt: '2024-12-01',
  },
  {
    key: '2',
    id: 'PRD-002',
    name: 'MacBook Air M2 13"',
    category: 'MacBook',
    price: 28990000,
    stock: 40,
    status: 'active',
    image: 'https://via.placeholder.com/100x100?text=MacBook+Air+M2',
    description: 'Chip Apple M2, pin trâu, màn Liquid Retina 13.6", phù hợp học tập & công việc.',
    createdAt: '2024-12-02',
  },
  {
    key: '3',
    id: 'PRD-003',
    name: 'ASUS ROG Strix G16 RTX 4060',
    category: 'Laptop gaming',
    price: 42990000,
    salePrice: 39990000,
    stock: 8,
    status: 'active',
    image: 'https://via.placeholder.com/100x100?text=ROG+Strix+G16',
    description: 'Gaming hiệu năng cao, màn 165Hz, tản nhiệt tốt, thích hợp game & đồ họa.',
    createdAt: '2024-12-03',
  },
  {
    key: '4',
    id: 'PRD-004',
    name: 'HP Spectre x360 14 (2-in-1)',
    category: 'Laptop 2-in-1',
    price: 36990000,
    stock: 0,
    status: 'out_of_stock',
    image: 'https://via.placeholder.com/100x100?text=HP+Spectre+x360',
    description: 'Thiết kế gập xoay, cảm ứng, kèm bút, phù hợp ghi chú & trình bày.',
    createdAt: '2024-12-04',
  },
  {
    key: '5',
    id: 'PRD-005',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    category: 'Laptop doanh nhân',
    price: 42990000,
    stock: 12,
    status: 'inactive',
    image: 'https://via.placeholder.com/100x100?text=ThinkPad+X1+Carbon',
    description: 'Máy doanh nhân bền bỉ, bàn phím tốt, bảo mật cao, trọng lượng siêu nhẹ.',
    createdAt: '2024-12-05',
  },
];

// ===== DANH MỤC LAPTOP =====
const mockCategories = [
  'Laptop văn phòng',
  'Ultrabook',
  'Laptop gaming',
  'Laptop đồ họa',
  'Laptop 2-in-1',
  'Laptop doanh nhân',
  'MacBook',
];

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  // Filter products
  const handleFilter = () => {
    let filtered = products;

    if (searchText) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText.toLowerCase()) ||
          product.id.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    if (selectedStatus) {
      filtered = filtered.filter((product) => product.status === selectedStatus);
    }

    setFilteredProducts(filtered);
  };

  React.useEffect(() => {
    handleFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, selectedCategory, selectedStatus, products]);

  const handleAddProduct = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    form.setFieldsValue(product);
    setIsModalVisible(true);
  };

  const handleDeleteProduct = (productId: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa sản phẩm',
      content: 'Bạn có chắc chắn muốn xóa sản phẩm này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okType: 'danger',
      onOk: () => {
        setProducts(products.filter((p) => p.id !== productId));
        message.success('Đã xóa sản phẩm thành công');
      },
    });
  };

  const handleSubmit = (values: any) => {
    if (editingProduct) {
      // Update product
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? { ...p, ...values } : p)),
      );
      message.success('Đã cập nhật sản phẩm thành công');
    } else {
      // Add new product
      const newProduct: Product = {
        ...values,
        key: Date.now().toString(),
        id: `PRD-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        image: 'https://via.placeholder.com/100x100?text=New+Laptop',
      };
      setProducts([...products, newProduct]);
      message.success('Đã thêm sản phẩm thành công');
    }
    setIsModalVisible(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'inactive':
        return 'orange';
      case 'out_of_stock':
        return 'red';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Đang bán';
      case 'inactive':
        return 'Tạm dừng';
      case 'out_of_stock':
        return 'Hết hàng';
      default:
        return status;
    }
  };

  const columns: ColumnsType<Product> = [
    {
      title: 'Hình ảnh',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (image: string) => (
        <Image
          src={image}
          alt="Product"
          width={60}
          height={60}
          style={{ objectFit: 'cover', borderRadius: 4 }}
        />
      ),
    },
    {
      title: 'Mã SP',
      dataIndex: 'id',
      key: 'id',
      width: 120,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Product) => (
        <div>
          <Text strong>{name}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.category}
          </Text>
        </div>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      width: 160,
      render: (price: number, record: Product) => (
        <div>
          {record.salePrice ? (
            <>
              <Text delete type="secondary">₫{price.toLocaleString()}</Text>
              <br />
              <Text strong style={{ color: '#f5222d' }}>
                ₫{record.salePrice.toLocaleString()}
              </Text>
            </>
          ) : (
            <Text strong>₫{price.toLocaleString()}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Tồn kho',
      dataIndex: 'stock',
      key: 'stock',
      width: 100,
      render: (stock: number) => (
        <Text style={{ color: stock > 20 ? '#52c41a' : stock > 0 ? '#faad14' : '#f5222d' }}>
          {stock}
        </Text>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 160,
      render: (_, record: Product) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EyeOutlined />}
            size="small"
            onClick={() => message.info('Xem chi tiết sản phẩm')}
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEditProduct(record)}
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            size="small"
            danger
            onClick={() => handleDeleteProduct(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Header */}
        {/* <div>
          <Title level={2}>Quản lý sản phẩm (Laptop)</Title>
          <Text type="secondary">Quản lý toàn bộ sản phẩm laptop trong cửa hàng</Text>
        </div> */}

        <Card>
          <Row gutter={16} style={{ marginBottom: 16 }}>
            <Col xs={24} sm={8}>
              <Input
                placeholder="Tìm theo tên hoặc mã (VD: XPS, PRD-...)"
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={24} sm={6}>
              <Select
                placeholder="Chọn danh mục"
                style={{ width: '100%' }}
                allowClear
                value={selectedCategory || undefined}
                onChange={(v) => setSelectedCategory(v || '')}
              >
                {mockCategories.map((category) => (
                  <Option key={category} value={category}>
                    {category}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} sm={6}>
              <Select
                placeholder="Chọn trạng thái"
                style={{ width: '100%' }}
                allowClear
                value={selectedStatus || undefined}
                onChange={(v) => setSelectedStatus(v || '')}
              >
                <Option value="active">Đang bán</Option>
                <Option value="inactive">Tạm dừng</Option>
                <Option value="out_of_stock">Hết hàng</Option>
              </Select>
            </Col>
            <Col xs={24} sm={4}>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddProduct}
                style={{ width: '100%' }}
              >
                Thêm sản phẩm
              </Button>
            </Col>
          </Row>

          <Table
            columns={columns}
            dataSource={filteredProducts}
            pagination={{
              total: filteredProducts.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} sản phẩm`,
            }}
            scroll={{ x: 900 }}
            rowKey="id"
          />
        </Card>

        <Modal
          title={editingProduct ? 'Chỉnh sửa sản phẩm laptop' : 'Thêm sản phẩm laptop'}
          open={isModalVisible}
          onCancel={() => setIsModalVisible(false)}
          footer={null}
          width={640}
        >
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Tên sản phẩm"
                  name="name"
                  rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
                >
                  <Input placeholder="VD: Dell XPS 13, ROG Strix..." />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Danh mục"
                  name="category"
                  rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
                >
                  <Select placeholder="Chọn danh mục">
                    {mockCategories.map((category) => (
                      <Option key={category} value={category}>
                        {category}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Giá gốc"
                  name="price"
                  rules={[{ required: true, message: 'Vui lòng nhập giá sản phẩm' }]}
                >
                  <InputNumber
                    style={{ width: '100%' }}
                    formatter={(value) => `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={(value) => value!.replace(/₫\s?|(,*)/g, '')}
                    placeholder="VD: 34990000"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Giá khuyến mãi" name="salePrice">
                  <InputNumber
                    style={{ width: '100%' }}
                    formatter={(value) => `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={(value) => value!.replace(/₫\s?|(,*)/g, '')}
                    placeholder="VD: 31990000"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Số lượng tồn kho"
                  name="stock"
                  rules={[{ required: true, message: 'Vui lòng nhập số lượng' }]}
                >
                  <InputNumber style={{ width: '100%' }} min={0} placeholder="VD: 10" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Trạng thái"
                  name="status"
                  rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
                >
                  <Select placeholder="Chọn trạng thái">
                    <Option value="active">Đang bán</Option>
                    <Option value="inactive">Tạm dừng</Option>
                    <Option value="out_of_stock">Hết hàng</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="Mô tả sản phẩm" name="description">
              <Input.TextArea rows={3} placeholder="VD: Cấu hình, màn hình, trọng lượng, pin..." />
            </Form.Item>

            <Form.Item label="Hình ảnh sản phẩm" name="image">
              <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Tải lên</div>
                </div>
              </Upload>
            </Form.Item>

            <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
              <Space>
                <Button onClick={() => setIsModalVisible(false)}>Hủy</Button>
                <Button type="primary" htmlType="submit">
                  {editingProduct ? 'Cập nhật' : 'Thêm mới'}
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>
      </Space>
    </div>
  );
};

export default Products;
