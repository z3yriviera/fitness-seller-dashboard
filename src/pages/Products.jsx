import React, { useState, useContext } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  message,
  Badge,
  Upload,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/products.css";

const Products = () => {
  const { theme } = useContext(ThemeContext);
  const [products, setProducts] = useState([
    {
      key: "1",
      name: "spor tayt",
      price: 249,
      stock: 18,
      category: "Giyim",
      status: "Stokta",
      image: "/images/products/tights.jpg",
    },
    {
      key: "2",
      name: "Protein Tozu",
      price: 699,
      stock: 8,
      category: "Spor Besini",
      status: "Az Stok",
      image: "/images/products/protein.jpg",
    },
    {
      key: "3",
      name: "Yoga Matı",
      price: 349,
      stock: 24,
      category: "Aksesuar",
      status: "Stokta",
      image: "/images/products/yoga.jpg",
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [imageUrl, setImageUrl] = useState(null);

  const handleAddProduct = (values) => {
    const newProduct = {
      key: Date.now().toString(),
      ...values,
      satatus: values.stock > 10 ? "Stokta":"Az Stok",
      image: imageUrl || "images/products/default.jpg",
    };
    setProducts([...products, newProduct]);
    setModalVisible(false);
    form.resetFields();
    setImageUrl(null);
    message.success("Yeni ürün eklendi 🎉");
  };

  const handleDelete = (key) => {
    setProducts(products.filter((p) => p.key !== key));
    message.success("Ürün silindi 💔");
  };

  const handleUpload = (info) => {
    if(info.file.originFileObj){
      const reader = new FileReader();
      reader.onload = () => setImageUrl(reader.result);
      reader.readAsDataURL(info.file.originFileObj);
    }
  };

  const columns = [
    {
      title: "Ürün Görseli",
      dataIndex: "image",
      render: (src) => <img src={src} alt="" className="product-img" />,
    },
    {
      title: "Ürün Adı",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Fiyat (₺)",
      dataIndex: "price",
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: "Stok",
      dataIndex: "stock",
      sorter: (a, b) => a.stock - b.stock,
      render: (stock) => (
        <span className={stock < 10 ? "low-stock" : ""}>{stock}</span>
      ),
    },
    {
      title: "Kategori",
      dataIndex: "category",
    },
    {
      title: "Durum",
      dataIndex: "status",
      render: (status) => (
        <Badge
          color={status === "Az Stok" ? "red" : "green"}
          text={status}
        />
      ),
    },
    {
      title: "İşlemler",
      dataIndex: "actions",
      render: (_, record) => (
        <Button danger size="small" onClick={() => handleDelete(record.key)}>
          Sil
        </Button>
      ),
    },
  ];

  return (
    <div className={`products-page ${theme}`}>
      <div className="products-header">
        <h2>Ürün Yönetimi</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalVisible(true)}
        >
          Yeni Ürün Ekle
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        pagination={{ pageSize: 5 }}
        bordered
        className="products-table"
      />

      <Modal
        title="Yeni Ürün Ekle"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddProduct}
          className="product-form"
        >
          <Form.Item
            label="Ürün Adı"
            name="name"
            rules={[{ required: true, message: "Ürün adı gerekli!" }]}
          >
            <Input placeholder="Ürün adı gir" />
          </Form.Item>

          <Form.Item
            label="Fiyat"
            name="price"
            rules={[{ required: true, message: "Fiyat gerekli!" }]}
          >
            <InputNumber
              min={1}
              prefix="₺"
              style={{ width: "100%" }}
              placeholder="Fiyat"
            />
          </Form.Item>

          <Form.Item
            label="Stok"
            name="stock"
            rules={[{ required: true, message: "Stok sayısı gerekli!" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Kategori"
            name="category"
            rules={[{ required: true, message: "Kategori seç!" }]}
          >
            <Select placeholder="Kategori seç">
              <Option value="Giyim">Giyim</Option>
              <Option value="Spor Besini">Spor Besini</Option>
              <Option value="Aksesuar">Aksesuar</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Görsel Yükle">
            <Upload
              showUploadList={false}
              beforeUpload={() => false}
              onChange={handleUpload}
            >
              <Button icon={<UploadOutlined />}>Fotoğraf Yükle</Button>
            </Upload>
            {imageUrl && (
              <img src={imageUrl} alt="preview" className="preview-img" />
            )}
          </Form.Item>

          <Button type="primary" htmlType="submit" className="save-btn">
            Kaydet
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Products;