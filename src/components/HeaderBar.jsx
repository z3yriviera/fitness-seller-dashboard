import React, { useContext } from "react";
import { Layout, Menu, Dropdown, Button } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MoonOutlined, SunOutlined, UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import "../styles/header.css";

const { Header } = Layout;

const HeaderBar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/login" || location.pathname === "/register") return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const profileMenu = {
    items: [
      {
        key: "1",
        label: <span onClick={() => navigate("/profile")}><UserOutlined /> Profilim</span>,
      },
      {
        key: "2",
        label: <span onClick={handleLogout}><LogoutOutlined /> Çıkış Yap</span>,
      },
    ],
  };

  const activeKey = location.pathname.split("/")[1] || "dashboard";

  return (
    <Header className={`custom-header ${theme}`}>
      <div className="logo" onClick={() => navigate("/dashboard")}>🌸 SellerPanel</div>

      <Menu mode="horizontal" selectedKeys={[activeKey]} className="nav-menu">
        <Menu.Item key="dashboard"><Link to="/dashboard">Dashboard</Link></Menu.Item>
        <Menu.Item key="products"><Link to="/products">Ürünler</Link></Menu.Item>
        <Menu.Item key="orders"><Link to="/orders">Siparişler</Link></Menu.Item>
        <Menu.Item key="blog"><Link to="/blog">Blog</Link></Menu.Item>
        <Menu.Item key="analytics"><Link to="/analytics">Analitik</Link></Menu.Item>
        <Menu.Item key="profile"><Link to="/profile">Profilim</Link></Menu.Item>
      </Menu>

      <div className="header-right">
        <Button
          type="text"
          icon={theme === "dark" ? <SunOutlined /> : <MoonOutlined />}
          onClick={toggleTheme}
          className="theme-btn"
        />
        {user ? (
          <Dropdown menu={profileMenu} placement="bottomRight">
            <Button type="text" className="user-btn">{user.name?.split(" ")[0]}</Button>
          </Dropdown>
        ) : (
          <Button type="primary" onClick={() => navigate("/login")}>Giriş Yap</Button>
        )}
      </div>
    </Header>
  );
};

export default HeaderBar;
