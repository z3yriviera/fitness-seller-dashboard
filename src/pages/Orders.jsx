import React, { useState, useContext } from "react";
import { Table, Tag, Select, Card } from "antd";
import { ThemeContext } from "../context/ThemeContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../styles/orders.css";

const { Option } = Select;

const Orders = () => {
  const { theme } = useContext(ThemeContext);
  const [statusFilter, setStatusFilter] = useState("Tümü");

  const orders = [
    {
      key: "1",
      id: "ORD-1234",
      customer: "Ahmet Yılmaz",
      date: "2025-10-12",
      total: 1250,
      status: "Teslim Edildi",
    },
    {
      key: "2",
      id: "ORD-1235",
      customer: "Elif Demir",
      date: "2025-10-13",
      total: 420,
      status: "Beklemede",
    },
    {
      key: "3",
      id: "ORD-1236",
      customer: "Can Kaya",
      date: "2025-10-14",
      total: 780,
      status: "İptal Edildi",
    },
    {
      key: "4",
      id: "ORD-1237",
      customer: "Merve Öztürk",
      date: "2025-10-15",
      total: 890,
      status: "Teslim Edildi",
    },
  ];

  const filteredOrders =
    statusFilter === "Tümü"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  const columns = [
    {
      title: "Sipariş ID",
      dataIndex: "id",
      sorter: (a, b) => a.id.localeCompare(b.id),
    },
    {
      title: "Müşteri",
      dataIndex: "customer",
    },
    {
      title: "Tarih",
      dataIndex: "date",
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: "Tutar (₺)",
      dataIndex: "total",
      sorter: (a, b) => a.total - b.total,
    },
    {
      title: "Durum",
      dataIndex: "status",
      render: (status) => {
        let color =
          status === "Teslim Edildi"
            ? "green"
            : status === "Beklemede"
            ? "orange"
            : "red";
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  const salesData = [
    { day: "Pzt", siparis: 8 },
    { day: "Sal", siparis: 5 },
    { day: "Çar", siparis: 7 },
    { day: "Per", siparis: 4 },
    { day: "Cum", siparis: 9 },
    { day: "Cmt", siparis: 6 },
    { day: "Paz", siparis: 10 },
  ];

  return (
    <div className={`orders-page ${theme}`}>
      <div className="orders-header">
        <h2>Sipariş Yönetimi</h2>
        <Select
          defaultValue="Tümü"
          style={{ width: 180 }}
          onChange={(val) => setStatusFilter(val)}
        >
          <Option value="Tümü">Tümü</Option>
          <Option value="Teslim Edildi">Teslim Edildi</Option>
          <Option value="Beklemede">Beklemede</Option>
          <Option value="İptal Edildi">İptal Edildi</Option>
        </Select>
      </div>

      {/* 📈 Haftalık sipariş trendi */}
      <Card className="orders-chart-card" title="Haftalık Sipariş Trendi">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="siparis"
              stroke={theme === "light" ? "#ff80ab" : "#ffb6c1"}
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* 📋 Sipariş Tablosu */}
      <Card className="orders-table-card" title="Tüm Siparişler">
        <Table
          columns={columns}
          dataSource={filteredOrders}
          pagination={{ pageSize: 5 }}
          bordered
        />
      </Card>
    </div>
  );
};

export default Orders;
