import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Select, message, Button, Row, Col } from "antd";
import { addUser, updateUser } from "../api/users";

const { Option } = Select;

const UserFormModal = ({ open, onClose, user, onSuccess }) => {
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      form.setFieldsValue(user);
    } else {
      form.resetFields();
    }
  }, [user, form]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      if (user) {
        await updateUser(user.id, values);
        message.success("User updated successfully");
      } else {
        await addUser(values);
        message.success("User added successfully");
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      message.error("Failed to save user");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      title={user ? "Edit User" : "Add User"}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="save"
          type="primary"
          loading={saving}
          onClick={handleSave}
          style={{ background: "#001529", borderColor: "#001529", color: "white" }}
        >
          {user ? "Update" : "Save"}
        </Button>,
      ]}
      width={Math.min(window.innerWidth * 0.9, 500)} 
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Row gutter={16}>
          <Col xs={24} sm={24}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter a name" }]}
            >
              <Input placeholder="Enter name" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={24}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter an email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input placeholder="Enter email" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={24}>
            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true, message: "Please select gender" }]}
            >
              <Select placeholder="Select gender">
                <Option value="Male">Male</Option>
                <Option value="Female">Female</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default UserFormModal;