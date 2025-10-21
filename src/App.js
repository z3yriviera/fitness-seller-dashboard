// src/App.js
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Layout } from "antd";
import HeaderBar from "./components/HeaderBar";
import AppRoutes from "./routes";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

const { Content } = Layout;

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Layout style={{ minHeight: "100vh" }}>
            <HeaderBar />
            <Content style={{ background: "var(--bg-color)", minHeight: "calc(100vh - 64px)" }}>
              <AppRoutes />
            </Content>
          </Layout>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
