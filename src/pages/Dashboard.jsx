import React, { useContext } from "react";
import { Card, Row, Col, Progress, Statistic, Typography } from "antd";
import {
  ShoppingOutlined,
  DollarCircleOutlined,
  UserOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/dashboard.css";

const { Title } = Typography;

const Dashboard = () => {
  const { theme } = useContext(ThemeContext);

  const stats = [
    {
      title: "Toplam Satış",
      value: "₺24.500",
      icon: <DollarCircleOutlined />,
    },
    {
      title: "Yeni Siparişler",
      value: 56,
      icon: <ShoppingOutlined />,
    },
    {
      title: "Yeni Kullanıcılar",
      value: 18,
      icon: <UserOutlined />,
    },
    {
      title: "Ziyaretçi Sayısı",
      value: "2.3K",
      icon: <BarChartOutlined />,
    },
  ];

  const salesData = [
    { month: "Ocak", satış: 4000 },
    { month: "Şubat", satış: 3000 },
    { month: "Mart", satış: 5000 },
    { month: "Nisan", satış: 4800 },
    { month: "Mayıs", satış: 5200 },
    { month: "Haziran", satış: 6100 },
  ];

  const pieData = [
    { name: "Kozmetik", value: 35 },
    { name: "Spor Ekipmanları", value: 25 },
    { name: "Giyim", value: 20 },
    { name: "Diğer", value: 20 },
  ];

  const COLORS =
    theme === "light"
      ? ["#ff80ab", "#ffb6c1", "#ffd6dc", "#ffdee4"]
      : ["#ffb6c1", "#ff99bb", "#ff80ab", "#ff6fa0"];

  return (
    <div className={`dashboard-page ${theme}`}>
      <Title level={2} className="dashboard-title">
        Hoş Geldin, Satıcı!
      </Title>

      {/* 📊 Üst istatistik kartları */}
      <Row gutter={[24, 24]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={12} lg={6} key={index}>
            <Card className="stat-card" bordered={false}>
              <div className="stat-icon">{stat.icon}</div>
              <Statistic title={stat.title} value={stat.value} />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 📈 Satış Grafiği */}
      <Card className="chart-card" title="Aylık Satış Grafiği">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <Line
              type="monotone"
              dataKey="satış"
              stroke={theme === "light" ? "#ff80ab" : "#ffb6c1"}
              strokeWidth={3}
              dot={{ r: 4 }}
            />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* 🥧 Ürün Dağılımı */}
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card className="chart-card" title="Kategori Dağılımı">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card className="chart-card" title="Mağaza Performansı">
            <p>Performans Oranı</p>
            <Progress
              percent={87}
              strokeColor={theme === "light" ? "#ff80ab" : "#ffb6c1"}
            />
            <p className="performance-text">
              Tebrikler! Geçen aya göre satışların %15 arttı 🎉
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
