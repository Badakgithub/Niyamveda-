import React from "react";
import { Container, Row, Col, Card,Badge } from "react-bootstrap";

const industries = [
  { title: "Manufacturing", icon: "bi bi-gear-fill" },
  { title: "Governments", icon: "bi bi-bank2" },
  { title: "Info. Technology", icon: "bi bi-cpu" },
  { title: "Security Services", icon: "bi bi-shield-lock-fill" },
  { title: "Education Sector", icon: "bi bi-mortarboard-fill" },
  { title: "Construction", icon: "bi bi-building" },
  { title: "Logistics", icon: "bi bi-truck" },
  { title: "Hospitality", icon: "bi bi-house-heart-fill" },
  { title: "Govt. Contractors", icon: "bi bi-person-badge-fill" },
  { title: "Banks", icon: "bi bi-bank" },
];

function IndustriesSection() {
  return (
    <section style={{ backgroundColor: "#fff8f3", padding: "50px 0" }}>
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
  WE SERVE
  </Badge>

        {/* First Row (5 cards) */}
        <Row className="g-4 justify-content-center mb-4">
          {industries.slice(0, 5).map((item, idx) => (
            <Col key={idx} xs={12} sm={6} md={4} lg={2}>
              <Card className="text-center shadow-sm border-0 p-3 h-200">
                <div className="mb-3">
                  <i
                    className={item.icon}
                    style={{ fontSize: "50px", color: "#ff9800" }}
                  ></i>
                </div>
                <Card.Body>
                  <Card.Title style={{ fontSize: "16px" ,fontWeight:"bold" }}>
                    {item.title}
                  </Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Second Row (5 cards) */}
        <Row className="g-4 justify-content-center">
          {industries.slice(5).map((item, idx) => (
            <Col key={idx} xs={12} sm={6} md={4} lg={2}>
              <Card className="text-center shadow-sm border-0 p-3 h-100">
                <div className="mb-3">
                  <i
                    className={item.icon}
                    style={{ fontSize: "50px", color: "#ff9800" }}
                  ></i>
                </div>
                <Card.Body>
                  <Card.Title style={{ fontSize: "16px" ,fontWeight:"bold" }}>
                    {item.title}
                  </Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default IndustriesSection;

