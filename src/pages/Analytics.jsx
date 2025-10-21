import React, { useContext, useState } from "react";
import { Card, DatePicker, Row, Col } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/analytics.css";

const { RangePicker } = DatePicker;

const COLORS = ["#ff80ab", "#ffb6c1", "#ff99bb", "#ffa6c9"];

const Analytics = () => {
  const { theme } = useContext(ThemeContext);
  const [dateRange, setDateRange] = useState(null);

  const salesData = [
    { day: "Pzt", satış: 1200 },
    { day: "Sal", satış: 980 },
    { day: "Çar", satış: 1400 },
    { day: "Per", satış: 1100 },
    { day: "Cum", satış: 1600 },
    { day: "Cmt", satış: 2000 },
    { day: "Paz", satış: 1750 },
  ];

  const ordersTrend = [
    { ay: "Ocak", sipariş: 240 },
    { ay: "Şubat", sipariş: 310 },
    { ay: "Mart", sipariş: 450 },
    { ay: "Nisan", sipariş: 390 },
    { ay: "Mayıs", sipariş: 520 },
  ];

  const categoryData = [
    { name: "Giyim", value: 400 },
    { name: "Spor Besini", value: 300 },
    { name: "Aksesuar", value: 200 },
    { name: "Ekipman", value: 100 },
  ];

  return (
    <div className={`analytics-page ${theme}`}>
      <div className="analytics-header">
        <h2>Analitik Raporlar</h2>
        <RangePicker onChange={setDateRange} />
      </div>

      <Row gutter={[24, 24]}>
        {/* Günlük satışlar */}
        <Col xs={24} lg={12}>
          <Card title="Haftalık Satışlar (₺)" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="satış"
                  fill={theme === "light" ? "#ff80ab" : "#ffb6c1"}
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Aylık sipariş trendi */}
        <Col xs={24} lg={12}>
          <Card title="Aylık Sipariş Trendi" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ordersTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ay" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sipariş"
                  stroke={theme === "light" ? "#ff80ab" : "#ffb6c1"}
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Kategori pay grafiği */}
        <Col xs={24} lg={12}>
          <Card title="Kategori Bazlı Satış Dağılımı" className="chart-card">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Analytics;
