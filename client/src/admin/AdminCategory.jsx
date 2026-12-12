import React, { useState, useEffect } from "react";
import { Button, Modal, Form, Input, Table, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";
import { toast } from "react-toastify";

const AdminCategory = () => {
  const [cookies] = useCookies(["token"]);
  const [data, setData] = useState([]);
  const [form] = Form.useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  // Modal ochish
  const showModal = () => {
    setEditId(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Modal yopish
  const handleCancel = () => {
    if (loading) return;

    setIsModalOpen(false);
    form.resetFields();
    setEditId(null);
  };

  // Barcha kategoriyalarni olish
  const getAllCategory = async () => {
    try {
      setTableLoading(true);

      const res = await axiosInstanse.get("/category", {
        timeout: 8000,
      });

      const categories = res.data.allCategory || [];

      // Takrorlangan kategoriyalarni olib tashlash
      const uniqueCategories = Array.from(
        new Map(
          categories.map((item) => [
            `${item.title?.trim().toLowerCase()}-${item.desc?.trim().toLowerCase()}`,
            item,
          ]),
        ).values(),
      );

      setData(uniqueCategories);
    } catch (err) {
      toast.error(
        !err.response
          ? "Internet bilan aloqa yo'q! Tarmoqni tekshiring."
          : "Kategoriyalarni olishda xatolik yuz berdi!",
      );

      console.log(err);
    } finally {
      setTableLoading(false);
    }
  };

  // Kategoriya yaratish va tahrirlash
  const createCategory = async (values) => {
    try {
      setLoading(true);

      const payload = {
        title: values.title.trim(),
        desc: values.desc.trim(),
      };

      if (editId) {
        await axiosInstanse.put(`/category/${editId}`, payload, {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
          timeout: 8000,
        });

        toast.success("Category almashtirildi!");
      } else {
        await axiosInstanse.post("/category", payload, {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
          timeout: 8000,
        });

        toast.success("Category yaratildi!");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditId(null);

      await getAllCategory();
    } catch (err) {
      toast.error(err.response?.data?.message || "Xatolik yuz berdi!");

      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Kategoriyani o'chirish
  const deleteCategory = async (id) => {
    try {
      await axiosInstanse.delete(`/category/${id}`, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
        timeout: 8000,
      });

      toast.success("Category o'chirildi!");

      await getAllCategory();
    } catch (err) {
      toast.error(err.response?.data?.message || "Category o'chirilmadi!");

      console.log(err);
    }
  };

  // Edit
  const handleEdit = (record) => {
    setEditId(record._id);

    form.setFieldsValue({
      title: record.title,
      desc: record.desc,
    });

    setIsModalOpen(true);
  };

  // Form submit
  const onFinish = (values) => {
    createCategory(values);
  };

  // Jadval ustunlari
  const columns = [
    {
      title: "No",
      key: "index",
      width: 100,
      render: (_, __, index) => index + 1,
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      width: "25%",
    },
    {
      title: "Description",
      dataIndex: "desc",
      key: "desc",
      width: "45%",
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      render: (_, record) => (
        <>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />

          <Popconfirm
            title="Kategoriyani o'chirmoqchimisiz?"
            description="Bu amalni qaytarib bo'lmaydi."
            okText="Ha"
            cancelText="Yo'q"
            onConfirm={() => deleteCategory(record._id)}
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              style={{ marginLeft: 8 }}
            />
          </Popconfirm>
        </>
      ),
    },
  ];

  // Sahifa ochilganda kategoriyalarni olish
  useEffect(() => {
    getAllCategory();
  }, []);

  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        Open Modal
      </Button>

      {/* Category Table */}
      <Table
        dataSource={data}
        columns={columns}
        loading={tableLoading}
        rowKey={(record) => record._id}
        pagination={{
          pageSize: 8,
          showSizeChanger: true,
          pageSizeOptions: ["8", "10", "20", "50"],
          showTotal: (total) => `Jami ${total} ta kategoriya`,
        }}
        locale={{
          emptyText: "Hozircha kategoriya mavjud emas",
        }}
        scroll={{
          x: "max-content",
        }}
      />

      {/* Modal */}
      <Modal
        title={editId ? "Edit Category" : "Category"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        closable={!loading}
        mask={{
          closable: !loading,
        }}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Title"
            name="title"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Title kiriting!",
              },
            ]}
          >
            <Input placeholder="Category title" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="desc"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Description kiriting!",
              },
            ]}
          >
            <Input.TextArea placeholder="Category description" rows={4} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              {editId ? "Saqlash" : "Yaratish"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminCategory;
