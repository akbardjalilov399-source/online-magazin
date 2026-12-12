import React, { useState, useEffect } from "react";

import {
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Table,
  Popconfirm,
  Image,
} from "antd";

import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";
import { toast } from "react-toastify";

const AdminProduct = () => {
  const [cookies] = useCookies(["token"]);

  const [data, setData] = useState([]);
  const [form] = Form.useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  // Barcha productlarni olish
  const getAllProduct = async () => {
    try {
      setTableLoading(true);

      const res = await axiosInstanse.get("/product", {
        timeout: 8000,
      });

      setData(res.data.allProduct || []);
    } catch (err) {
      toast.error(
        !err.response
          ? "Internet bilan aloqa yo'q!"
          : "Productlarni olishda xatolik!",
      );

      console.log(err);
    } finally {
      setTableLoading(false);
    }
  };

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

  // Product yaratish va tahrirlash
  const createProduct = async (values) => {
    try {
      setLoading(true);

      const payload = {
        title: values.title.trim(),
        price: values.price,
        desc: values.desc.trim(),
        image: values.image.trim(),
      };

      if (editId) {
        await axiosInstanse.put(`/product/${editId}`, payload, {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
          timeout: 8000,
        });

        toast.success("Product yangilandi!");
      } else {
        await axiosInstanse.post("/product", payload, {
          headers: {
            Authorization: `Bearer ${cookies.token}`,
          },
          timeout: 8000,
        });

        toast.success("Product yaratildi!");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditId(null);

      await getAllProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Xatolik yuz berdi!");

      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Product o'chirish
  const deleteProduct = async (id) => {
    try {
      await axiosInstanse.delete(`/product/${id}`, {
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
        timeout: 8000,
      });

      toast.success("Product o'chirildi!");

      await getAllProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Product o'chirilmadi!");

      console.log(err);
    }
  };

  // Product edit
  const handleEdit = (record) => {
    setEditId(record._id);

    form.setFieldsValue({
      title: record.title,
      price: record.price,
      desc: record.desc,
      image: record.image,
    });

    setIsModalOpen(true);
  };

  // Table columns
  const columns = [
    {
      title: "No",
      key: "index",
      width: 80,
      render: (_, __, index) => index + 1,
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (image) => (
        <Image
          src={image}
          width={80}
          height={80}
          style={{ objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `${price} so'm`,
    },
    {
      title: "Description",
      dataIndex: "desc",
      key: "desc",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />

          <Popconfirm
            title="Productni o'chirmoqchimisiz?"
            description="Bu amalni qaytarib bo'lmaydi."
            okText="Ha"
            cancelText="Yo'q"
            onConfirm={() => deleteProduct(record._id)}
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

  // Sahifa ochilganda productlarni olish
  useEffect(() => {
    getAllProduct();
  }, []);

  return (
    <div style={{ width: "100%", minWidth: 0 }}>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        Add Product
      </Button>

      {/* Product Table */}
      <Table
        dataSource={data}
        columns={columns}
        loading={tableLoading}
        rowKey={(record) => record._id}
        pagination={{
          pageSize: 8,
          showSizeChanger: true,
          pageSizeOptions: ["8", "10", "20", "50"],
          showTotal: (total) => `Jami ${total} ta product`,
        }}
        locale={{
          emptyText: "Hozircha product mavjud emas",
        }}
        scroll={{
          x: "max-content",
        }}
      />

      {/* Product Modal */}
      <Modal
        title={editId ? "Edit Product" : "Add Product"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        closable={!loading}
        mask={{
          closable: !loading,
        }}
      >
        <Form form={form} layout="vertical" onFinish={createProduct}>
          {/* Title */}
          <Form.Item
            label="Product title"
            name="title"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Product nomini kiriting!",
              },
            ]}
          >
            <Input placeholder="Product name" />
          </Form.Item>

          {/* Price */}
          <Form.Item
            label="Price"
            name="price"
            rules={[
              {
                required: true,
                type: "number",
                min: 0,
                message: "Product narxini kiriting!",
              },
            ]}
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="Product price"
            />
          </Form.Item>

          {/* Description */}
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
            <Input.TextArea placeholder="Product description" rows={4} />
          </Form.Item>

          {/* Image */}
          <Form.Item
            label="Image URL"
            name="image"
            rules={[
              {
                required: true,
                type: "url",
                message: "To'g'ri rasm URL kiriting!",
              },
            ]}
          >
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>

          {/* Submit */}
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

export default AdminProduct;
