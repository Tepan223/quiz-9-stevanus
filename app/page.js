'use client'
import { Card, Row, Col, Typography, Spin, Rate, Tag } from "antd";
import { useEffect, useState } from "react";

const { Title, Text, Paragraph } = Typography;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://dummyjson.com/products?limit=12&sort=desc");
      const data = await res.json();
      setProducts(data.products);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  if (loading)
    return <Spin style={{ display: "block", margin: "100px auto" }} size="large" />;

  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <Title
        level={2}
        style={{ textAlign: "center", marginBottom: "40px", color: "#722ed1" }}
      >
        Featured Products
      </Title>

      <Row gutter={[24, 24]}>
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s",
              }}
              cover={
                <img
                  alt={product.title}
                  src={product.thumbnail}
                  style={{
                    height: 330,
                    objectFit: "cover",
                    transition: "transform 0.3s",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              }
            >
              <Tag color="purple" style={{ marginBottom: 8 }}>
                {product.category}
              </Tag>

              <Title level={5} ellipsis={{ rows: 2 }}>
                {product.title}
              </Title>

              <Text type="secondary" style={{ display: "block", marginBottom: 8 }}>
                {product.brand}
              </Text>

              <Rate disabled defaultValue={product.rating} allowHalf style={{ fontSize: 14 }} />

              <div style={{ marginTop: 12 }}>
                <Text strong style={{ fontSize: 16, color: "#722ed1" }}>
                  ${product.price}
                </Text>
              </div>

              {/* 🧾 Tambahan stok produk */}
              <Text
                style={{
                  display: "block",
                  marginTop: 4,
                  fontSize: 13,
                  color: product.stock > 10 ? "green" : "red",
                }}
              >
                {product.stock > 0
                  ? `In Stock: ${product.stock} pcs`
                  : "Out of Stock"}
              </Text>

              <Paragraph
                ellipsis={{ rows: 2 }}
                style={{ fontSize: 13, color: "#555", marginTop: 8, marginBottom: 0 }}
              >
                {product.description}
              </Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
