import React, { useState, useContext } from "react";
import { Card, Row, Col, Button, Modal, Form, Input, Upload, message } from "antd";
import { PlusOutlined, UploadOutlined, HeartOutlined, EyeOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/blog.css";

const { TextArea } = Input;

const initialPosts = [
  {
    id: "1",
    title: "Satışları Artırmanın 5 Yolu",
    cover: "/images/blog/blog1.jpg",
    excerpt: "Dönüşüm oranını artırmak için ürün sayfalarında bu ipuçlarını deneyin...",
    content: "<p>Ürün fotoğraflarını netleştirin, açıklamaları sadeleştirin...</p>",
    likes: 12,
    views: 128,
    createdAt: "2025-10-10",
  },
  {
    id: "2",
    title: "Kampanya Takvimi Nasıl Planlanır?",
    cover: "/images/blog/blog2.jpg",
    excerpt: "Aylık/haftalık planlamayla kampanyalarınız daha etkili olur.",
    content: "<p>Önce amacınızı belirleyin, sonra hedef kitlenizi segmente edin...</p>",
    likes: 7,
    views: 96,
    createdAt: "2025-10-14",
  },
];

const Blog = () => {
  const { theme } = useContext(ThemeContext);
  const [posts, setPosts] = useState(initialPosts);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [coverPreview, setCoverPreview] = useState(null);
  const [content, setContent] = useState("");

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  const handleView = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p))
    );
  };

  const handleCoverUpload = (info) => {
    if (info.file.originFileObj) {
      const reader = new FileReader();
      reader.onload = () => setCoverPreview(reader.result);
      reader.readAsDataURL(info.file.originFileObj);
    }
    return false;
  };

  const onFinish = (values) => {
    if (!content || content.replace(/<(.|\n)*?>/g, "").trim().length === 0) {
      message.warning("Lütfen içerik giriniz.");
      return;
    }
    const newPost = {
      id: Date.now().toString(),
      title: values.title,
      cover: coverPreview || "/images/blog/default.jpg",
      excerpt: values.excerpt,
      content,
      likes: 0,
      views: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPosts([newPost, ...posts]);
    setOpen(false);
    setCoverPreview(null);
    setContent("");
    form.resetFields();
    message.success("Yeni blog yazısı eklendi 🎉");
  };

  return (
    <div className={`blog-page ${theme}`}>
      <div className="blog-header">
        <h2>Blog / İçerik Yönetimi</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
          Yeni Yazı Ekle
        </Button>
      </div>

      <Row gutter={[24, 24]}>
        {posts.map((post) => (
          <Col xs={24} sm={12} md={8} key={post.id}>
            <Card
              className="blog-card"
              cover={<img alt={post.title} src={post.cover} className="blog-cover" />}
            >
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span className="meta-left">{post.createdAt}</span>
                <div className="meta-right">
                  <Button
                    size="small"
                    className="meta-btn"
                    onClick={() => handleView(post.id)}
                    icon={<EyeOutlined />}
                  >
                    {post.views}
                  </Button>
                  <Button
                    size="small"
                    className="meta-btn"
                    onClick={() => handleLike(post.id)}
                    icon={<HeartOutlined />}
                  >
                    {post.likes}
                  </Button>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title="Yeni Blog Yazısı"
        open={open}
        onCancel={() => {
          setOpen(false);
          setCoverPreview(null);
        }}
        footer={null}
        destroyOnClose
      >
        <Form layout="vertical" form={form} onFinish={onFinish} className="blog-form">
          <Form.Item
            label="Başlık"
            name="title"
            rules={[{ required: true, message: "Başlık gerekli!" }]}
          >
            <Input placeholder="Örn: Satışları artırmanın 5 yolu" />
          </Form.Item>

          <Form.Item
            label="Özet"
            name="excerpt"
            rules={[{ required: true, message: "Kısa bir özet gir!" }]}
          >
            <TextArea rows={3} placeholder="Kısa bir özet yaz..." />
          </Form.Item>

          <Form.Item label="Kapak Görseli">
            <Upload
              showUploadList={false}
              beforeUpload={() => false}
              onChange={handleCoverUpload}
            >
              <Button icon={<UploadOutlined />}>Görsel Yükle</Button>
            </Upload>
            {coverPreview && <img src={coverPreview} alt="preview" className="cover-preview" />}
          </Form.Item>

          <Form.Item label="İçerik">
            <ReactQuill theme="snow" value={content} onChange={setContent} />
          </Form.Item>

          <Button type="primary" htmlType="submit" className="save-btn">
            Yayınla
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Blog;
