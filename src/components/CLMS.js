import React,{useEffect} from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

const CLMS = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div style={{ backgroundColor: "#fff6f0", padding: "120px 0px" }}>
      <Container>
        {/* Heading */}
        <Row className="justify-content-center mb-4">
          <Col xs="auto">
            <h2 className="fw-bold text-center" style={{ fontSize: "2.2rem" }}>
              Contract Labour Management Services (CLMS)
            </h2>
          </Col>
        </Row>

        <br />
        <br />

        {/* Image and Text Side-by-Side */}
        <Row className="align-items-start gx-4">
          {/* Image Column */}
          <Col md="5" style={{ display: "flex", justifyContent: "flex-start" }}>
            <Image
              src="https://niyamveda.com/assets/img/c1-removebg-preview.png"
              alt="Contract Labour Management"
              style={{ width: "100%", maxWidth: "420px", height: "auto" }}
            />
          </Col>

          {/* Text Column */}
          <Col
            md="7"
            style={{
              paddingLeft: 0,
              fontSize: "18px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "center",
              textAlign:" justify",
              marginTop: "35px",
            }}
          >
            <p>
              At Niyamveda, we specialize in end-to-end Contract Labour Management,
              ensuring that organizations and their contractors fully comply with the
              Contract Labour (Regulation and Abolition) Act, 1970, and other applicable
              labour laws. We help businesses avoid legal penalties, ensure fair labour practices,
              and build compliant workforce systems by managing all documentation,
              licensing and reporting requirements. Our Contract Labour Management System (CLMS) services streamline the entire
              lifecycle of contract workers, from on-boarding and compliance to off-boarding
              and performance management, ensuring efficient and compliant operations. We offer solutions to manage contractors, maintain statutory records,
              track attendance and work hours, and generate reports.
            </p>
          </Col>
        </Row>
      </Container>

      {/* "We Offer" Section */}
      <div style={{ backgroundColor: "#ffffff", padding: "60px 20px", marginTop: "50px" }}>
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10}>
              <h3 className="fw-bold mb-4 text-center">
                Here's a more detailed breakdown of our services:
              </h3>
              <ul style={{ fontSize: "18px", lineHeight: "2.0", textAlign:"justify" }}>
                <li>
                  <strong>Vendor Registration & Licensing:</strong> Assisting in obtaining and renewing contractor
                  licenses under the CLRA Act for both principal employers and contractors.
                </li>
                <li>
                  <strong>Contractor Documentation Management:</strong> Reviewing agreements, registrations &
                  work orders, ensuring service period of third-party contractors.
                </li>
                <li>
                  <strong>On-boarding and Off-boarding:</strong> Streamlined processes for on-boarding new contractors
                  and ensuring smooth off-boarding when their contracts end.
                </li>
                <li>
                  <strong>Maintenance of Statutory Registers & Records:</strong> Managing statutory forms as per required
                  acts like Minimum Wages Act, CLRA, Gratuity and Bonus Act.
                </li>
                <li>
                  <strong>Issuance Compliance certificate:</strong> Issue certificate to each contractor for 100% proper compliance.
                </li>
                <li>
                  <strong>Contractor Compliance Audits:</strong> Periodic reviews of third-party contractor documents,
                  wage payments, insurance, and statutory dues to ensure full compliance before authorities inspections.
                </li>
                <li>
                  <strong>Training & Awareness:</strong> Educating site supervisors, contractors, and HR teams on their
                  responsibilities and providing checklists, SOPs and updates on new regulatory changes.
                </li>
                <li>
                  <strong>Preparation & Submission of Statutory Returns:</strong> Filing periodic returns and reports to labour authorities.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default CLMS;

