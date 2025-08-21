import React from "react";
import { Table, Button, Space } from "antd";

const UserTable = ({ users, onEdit, onDelete }) => {
  const columns = [
    {
      title: <span style={{ color: "#001529" }}>Name</span>,
      dataIndex: "name",
      key: "name",
    },
    {
      title: <span style={{ color: "#001529" }}>Email</span>,
      dataIndex: "email",
      key: "email",
    },
    {
      title: <span style={{ color: "#001529" }}>Gender</span>,
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: <span style={{ color: "#001529" }}>Actions</span>,
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            style={{
              background: "#001529",
              color: "white",
              border: "none",
            }}
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>
          <Button danger onClick={() => onDelete(record.id)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      dataSource={users}
      columns={columns}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      scroll={{ x: "max-content" }} 
    />
  );
};

export default UserTable;

