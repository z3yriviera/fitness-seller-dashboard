import React, { useState, useContext } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/auth.css";

const Register = () => {
  const { register } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = (values) => {
    if (values.password !== values.confirmPassword) {
      message.error("Şifreler eşleşmiyor!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      register(values.name, values.email, values.password);
      message.success("Kayıt başarılı! Giriş yapabilirsin 💗");
      navigate("/login");
    }, 1000);
  };

  return (
    <div className={`auth-page ${theme}`}>
      <Card className="auth-card">
        <h2>Kayıt Ol</h2>
        <Form layout="vertical" onFinish={onFinish} className="auth-form">
          <Form.Item
            label="Ad Soyad"
            name="name"
            rules={[{ required: true, message: "Ad soyad gerekli!" }]}
          >
            <Input placeholder="Ad Soyad" />
          </Form.Item>

          <Form.Item
            label="E-posta"
            name="email"
            rules={[
              { required: true, message: "E-posta gerekli!" },
              { type: "email", message: "Geçerli bir e-posta girin!" },
            ]}
          >
            <Input placeholder="E-posta adresiniz" />
          </Form.Item>

          <Form.Item
            label="Şifre"
            name="password"
            rules={[{ required: true, message: "Şifre gerekli!" }]}
          >
            <Input.Password placeholder="Şifrenizi girin" />
          </Form.Item>

          <Form.Item
            label="Şifre (Tekrar)"
            name="confirmPassword"
            rules={[{ required: true, message: "Şifre tekrar gerekli!" }]}
          >
            <Input.Password placeholder="Şifrenizi tekrar girin" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="auth-btn"
          >
            Kayıt Ol
          </Button>

          <p className="auth-switch">
            Zaten hesabın var mı? <Link to="/login">Giriş Yap</Link>
          </p>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
