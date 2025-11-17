"use client";

import { Card, Button } from "antd";
import { useRouter } from "next/navigation";

const products = [
  { id: 1, name: "Laptop", price: "$900", desc: "High performance laptop." },
  { id: 2, name: "Mouse", price: "$25", desc: "Wireless optical mouse." },
  { id: 3, name: "Keyboard", price: "$45", desc: "Mechanical gaming keyboard." },
];

export default function ProductDetail({ params }) {
  const router = useRouter();
  const { id } = params;

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div>
      <Button onClick={() => router.back()} style={{ marginBottom: 20 }}>
        Back
      </Button>

      <Card title={product.name} bordered={true}>
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Price:</strong> {product.price}</p>
        <p><strong>Description:</strong> {product.desc}</p>
      </Card>
    </div>
  );
}
