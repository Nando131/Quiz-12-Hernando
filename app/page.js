"use client";

import { Button } from "antd";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div>
      <h1>Welcome to Product App</h1>
      <Button type="primary" onClick={() => router.push("/products")}>
        Go to Products
      </Button>
    </div>
  );
}
