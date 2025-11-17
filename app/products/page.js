"use client";

import { Table, Button } from "antd";
import { useRouter } from "next/navigation";

const products = [
  { id: 1, name: "Laptop", price: "$900" },
  { id: 2, name: "Mouse", price: "$25" },
  { id: 3, name: "Keyboard", price: "$45" },
];

export default function ProductList() {
  const router = useRouter();

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Product",
      dataIndex: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button type="primary" onClick={() => router.push(`/products/${record.id}`)}>
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <div>
      <h1>Product List</h1>
      <Table dataSource={products} columns={columns} rowKey="id" />
    </div>
  );
}
