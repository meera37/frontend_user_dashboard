import React, { useEffect, useState } from "react";
import { Button, message, Spin, Select, Layout, Input, Row, Col, Card, Typography } from "antd";
import { getUsers, softDeleteUser } from "../api/users";
import UserTable from "../components/UserTable";
import UserFormModal from "../components/UserFormModal";
import AppHeader from "../components/Header";
import AppFooter from "../components/Footer";
import { Grid } from "antd";

const { useBreakpoint } = Grid;
const { Option } = Select;
const { Content } = Layout;
const { Title } = Typography;

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [genderFilter, setGenderFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const screens = useBreakpoint();


  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res);
    } catch (err) {
      console.error("Fetch error:", err);
      message.error("Failed to load users");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await softDeleteUser(id);
      message.success("User deleted successfully");
      fetchUsers();
    } catch (err) {
      message.error("Delete failed");
    }
  };

  const filteredUsers = users
    .filter((u) => genderFilter === "All" || u.gender === genderFilter)
    .filter((u) => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppHeader />

      <Content style={{ padding: 20 }}>
        <Card
          style={{

            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >



          <Row justify="space-between" align="middle" style={{ marginBottom: 16, flexWrap: "wrap" }}>
            <Col xs={24} sm={16}>
              <span
                style={{
                  fontStyle: "italic",
                  fontWeight: 500,
                  color: "#001529",
                  fontSize: 18,
                }}
              >
                Keep track of all your users in one place!
              </span>
            </Col>

            <Col xs={24} sm={8} style={{ marginTop: screens.xs ? 8 : 0, display: "flex", justifyContent: screens.xs ? "stretch" : "flex-end" }}>
              <Button
                style={{
                  background: "#001529",
                  color: "white",
                  width: screens.xs ? "100%" : 160,
                }}
                onClick={() => {
                  setEditingUser(null);
                  setModalOpen(true);
                }}
              >
                Add User
              </Button>
            </Col>
          </Row>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={16} md={16} lg={18}>
              <Input.Search
                placeholder="Search by name"
                allowClear
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Col>

            <Col xs={24} sm={8} md={8} lg={6} style={{ display: "flex", alignItems: "center" }}>
              <span style={{ marginRight: 8 }}>Gender:</span>
              <Select
                value={genderFilter}
                onChange={setGenderFilter}
                style={{ width: "100%" }}
              >
                <Option value="All">All</Option>
                <Option value="Male">Male</Option>
                <Option value="Female">Female</Option>
              </Select>
            </Col>
          </Row>

          <div style={{ marginTop: 20 }}>
            {loading ? (
              <Spin />
            ) : (
              <UserTable
                users={filteredUsers}
                onEdit={(user) => {
                  setEditingUser(user);
                  setModalOpen(true);
                }}
                onDelete={handleDelete}
              />
            )}
          </div>
        </Card>


        <UserFormModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          user={editingUser}
          onSuccess={fetchUsers}
        />
      </Content>

      <AppFooter />
    </Layout>
  );
};

export default Dashboard;
