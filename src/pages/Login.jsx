import React, { useContext, useState } from "react";
import { Form, Input, Button, Checkbox, Card, message } from "antd";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/auth.css";

const Login = () => {
  const { login } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    setTimeout(() => {
      const success = login(values.email, values.password, values.remember);
      setLoading(false);
      if (success) {
        message.success("Hoş geldin 💗");
        navigate("/dashboard");
      } else {
        message.error("E-posta veya şifre hatalı!");
      }
    }, 1000);
  };

  return (
    <div className={`auth-page ${theme}`}>
      <Card className="auth-card">
        <h2>Giriş Yap</h2>
        <Form layout="vertical" onFinish={onFinish} className="auth-form">
          <Form.Item
            label="E-posta"
            name="email"
            rules={[{ required: true, message: "E-posta gerekli!" }]}
          >
            <Input placeholder="E-posta adresinizi girin" />
          </Form.Item>

          <Form.Item
            label="Şifre"
            name="password"
            rules={[{ required: true, message: "Şifre gerekli!" }]}
          >
            <Input.Password placeholder="Şifrenizi girin" />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Beni hatırla</Checkbox>
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="auth-btn"
          >
            Giriş Yap
          </Button>

          <p className="auth-switch">
            Hesabın yok mu? <Link to="/register">Kayıt Ol</Link>
          </p>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
