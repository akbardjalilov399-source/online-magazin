
import React, { useEffect, useState } from "react";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  VideoCameraOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

import { Button, Layout, Menu, theme, Card, Spin } from "antd";

import {
  Link,
  Route,
  Routes,
  useNavigate,
  useLocation,
} from "react-router-dom";

import AdminCategory from "./AdminCategory";
import AdminProduct from "./AdminProduct";

const { Header, Sider, Content } = Layout;

const Admin = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [cookies, , removeCookie] = useCookies(["token"]);

  const [usersCount, setUsersCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // User sonini olish
  useEffect(() => {
    const getUsersCount = async () => {
      try {
        const res = await axiosInstanse.get("/users/count", {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
        });

        setUsersCount(res.data.count);
      } catch (error) {
        console.log("User sonini olishda xato:", error);
      } finally {
        setLoading(false);
      }
    };

    if (cookies.token) {
      getUsersCount();
    }
  }, [cookies.token]);

  // Logout
  const handleLogout = () => {
    removeCookie("token", { path: "/" });
    navigate("/login");
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        breakpoint="lg"
        onBreakpoint={(broken) => setCollapsed(broken)}
      >
        <div className="demo-logo-vertical" />

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[
            location.pathname === "/product" ? "2" : "1",
          ]}
          items={[
            {
              key: "1",
              icon: <UserOutlined />,
              label: <Link to="/">Category</Link>,
            },
            {
              key: "2",
              icon: <VideoCameraOutlined />,
              label: <Link to="/product">Product</Link>,
            },
          ]}
        />
      </Sider>

      {/* Main Layout */}
      <Layout style={{ minWidth: 0 }}>
        {/* Header */}
        <Header
          style={{
            padding: "0 20px",
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            type="text"
            icon={
              collapsed ? (
                <MenuUnfoldOutlined />
              ) : (
                <MenuFoldOutlined />
              )
            }
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />

          <Button
            danger
            type="primary"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Header>

        {/* Content */}
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            overflowX: "auto",
            overflowY: "auto",
          }}
        >
          {/* Users statistikasi */}
          <Card
            title="Users"
            style={{ maxWidth: 300, marginBottom: 24 }}
          >
            {loading ? (
              <Spin />
            ) : (
              <>
                <h1 style={{ fontSize: 32, color: "#1677ff" }}>
                  {usersCount}
                </h1>
                <p>Jami foydalanuvchilar</p>
              </>
            )}
          </Card>

          <Routes>
            <Route path="/" element={<AdminCategory />} />
            <Route path="/product" element={<AdminProduct />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Admin;
