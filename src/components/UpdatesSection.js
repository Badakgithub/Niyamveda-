import React from "react";
import { Container, Row, Col, Card, Carousel,Badge } from "react-bootstrap";

const updates = [
  {
    img: "https://pibindia.wordpress.com/wp-content/uploads/2017/01/national-apprenticeship-promotion-scheme.jpg",
    title: "Apprenticeship Rules Amended - New Stipends and Eligibility",
    pdf: "./Apprenticeship Rules Amended - New Stipends and Eligibility.pdf",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdZq1nyVXSBCgk3RxrNe3V1n3tbk5aq3E3fA&s",
    title: "Central Minimum Wages & VDA Order October 2025",
    pdf: "./Central Minimum Wages & VDA Order October 2025 01.10.2025.pdf",
  },
  {
    img: "https://www.paisabazaar.com/wp-content/uploads/2021/09/EPF-contribution.jpg",
    title: "EPF Contribution Rate",
    pdf: "./EPF Contribution Rate.pdf",
  },
  {
    img: "https://media.licdn.com/dms/image/sync/v2/D4D27AQEfskZp4fM4Ng/articleshare-shrink_800/B4DZlci9zmJcAI-/0/1758194294671?e=2147483647&v=beta&t=YeDDojmfNXEw312-o7s2kzFwU9vd-AVF4rijoCppDuw",
    title: "EPFO Simplifies PF Transfers Annexure K Now Available on Member Portal",
    pdf: "./EPFO Simplifies PF Transfers Annexure K Now Available on Member Portal.pdf",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnmseaGZLM__oXGkQgAknkogSMFMqToVV0WQ&s",
    title: "List of SST tie up Hospital in Maharashtra Regionon 01.09.2025",
    pdf: "./List of SST tie up Hospital in Maharashtra Regionon 01.09.2025.pdf",
  },
  {
    img: "https://hrinformative.com/wp-content/uploads/2025/08/Maharashtra-Minimum-Wages-and-House-Rent-Allowance-for-Shops-Establishments-July%E2%80%93December-2025.webp",
    title: "Maharashtra Minimum Wages Rate 1st July 2025 to 31st December 2025",
    pdf: "./Maharashtra Minimum Wages Rate 1st July 2025 to 31st December 2025.pdf",
  },
  {
    img: "https://assets.eztax.in/images/professional-tax-in-maharashtra.jpg",
    title: "Maharashtra PT Rate Schedule w.e.f. 01.04.2023",
    pdf: "./Maharashtra PT Rate Schedule w.e.f. 01.04.2023.pdf",
  },
];

function UpdatesSection() {
  const chunkSize = 3;
  const slides = [];

  // ✅ Make last slide continuous (wrap from start)
  for (let i = 0; i < updates.length; i += chunkSize) {
    let chunk = updates.slice(i, i + chunkSize);
    if (chunk.length < chunkSize) {
      chunk = [...chunk, ...updates.slice(0, chunkSize - chunk.length)];
    }
    slides.push(chunk);
  }

  return (
    <Container className="my-5 text-center">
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
  LATEST UPDATES
  </Badge>
      <br />
      <br />
      <Carousel
        indicators={false}
        controls={false}
        wrap={true}
        interval={7000}
        pause={false}
      >
        {slides.map((group, index) => (
          <Carousel.Item key={index}>
            <Row className="g-4">
              {group.map((item, idx) => (
                <Col key={idx} xs={12} md={4}>
                  <Card className="shadow-sm border-0 rounded-4 h-100">
                    <Card.Img
                      variant="top"
                      src={item.img}
                      className="rounded-top-4"
                      // style={{ height: "300px", objectFit: "cover" }}
                      style={{ height: "300px", objectFit: "contain", width: "100%", backgroundColor: "#f8f9fa" }}

                    />
                    <Card.Body className="d-flex flex-column justify-content-between">
                      <div>
                        <Card.Title>{item.title}</Card.Title>
                      </div>

                      {/* ✅ Direct Download Link */}
                      <div className="text-center mt-3">
                        <a
                          href={item.pdf}
                          download
                          className="text-decoration-none fw-semibold"
                          style={{
                            color: "#0d6efd",
                            border: "1px solid #0d6efd",
                            borderRadius: "25px",
                            padding: "8px 20px",
                            display: "inline-block",
                            transition: "0.3s",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = "#0d6efd";
                            e.target.style.color = "white";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = "transparent";
                            e.target.style.color = "#0d6efd";
                          }}
                        >
                          Read Update
                          {/* 📄 Download PDF */}
                        </a>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}

export default UpdatesSection;
