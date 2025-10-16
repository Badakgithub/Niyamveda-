import React from "react";
import { Container, Row, Col,Badge } from "react-bootstrap";
import { FaClipboardList, FaRegSmile, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  { icon: <FaClipboardList size={28} />, title: "15+ Years", desc: "Experience" },
  { icon: <FaRegSmile size={28} />, title: "150+", desc: "Clients" },
  { icon: <FaUsers size={28} />, title: "5+ Lakhs", desc: "Labours" },
];

export default function ClientBase() {
  return (
    <div style={{ backgroundColor: "#fff9f6", padding: "100px 20px" }}>
      <Container className="text-center">
  <Badge
    bg="transparent"
    className="client-base-badge mb-4 px-4 py-3 rounded-pill"
    style={{
      border: "2px solid orange",
      backgroundColor: "rgba(232, 155, 13, 0.99)",
      color: "orange",
      fontSize: "1.2rem",
      fontWeight: "600",
    }}
  >
    CLIENT BASE
  </Badge>
        <Row className="justify-content-center">
          {stats.map((item, idx) => (
            <Col md={4} sm={6} xs={12} key={idx} className="mb-4">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: idx * 0.3 }} // 👈 delay for one-after-another effect
                className="p-4 text-center shadow rounded bg-white"
              >
                <div
                  style={{
                    backgroundColor: "#f57c00",
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    color: "#fff",
                    marginBottom: "20px",
                  }}
                >
                  {item.icon}
                </div>
                <h5 style={{ fontWeight: "bold",fontSize:"24px" }}>{item.title}</h5>
                <p style={{ margin: 0,fontSize:"18px" }}>{item.desc}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

