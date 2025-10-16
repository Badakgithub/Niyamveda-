import React,{useEffect} from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

const HR = () => {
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
              HR Statutory Compliance Management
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
              src="https://niyamveda.com/assets/img/hrcs-removebg-preview.png"
              alt="HR Statutory Compliance Management"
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
              textAlign:"justify",
              marginTop: "35px",
            }}
          >
            <p>
              We offer comprehensive HR statutory compliance management services to ensure our clients adhere 
              to all relevant labor laws and regulations. This includes providing expert guidance on legal 
              requirements, assisting with the implementation of compliance procedures, and ensuring ongoing 
              monitoring and updates as laws change. We also provide support during audits and inspections.
            </p>
          </Col>
        </Row>
      </Container>

      {/* "We Offer" Section */}
      <div style={{ backgroundColor: "#ffffff", padding: "60px 20px", marginTop: "50px" }}>
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10}>
              <h3 className="fw-bold mb-4 text-center">We Offer:</h3>
              <ul style={{ fontSize: "18px", lineHeight: "2.0",textAlign:"justify" }}>
                <li>
                  <strong>Legal Expertise and Guidance:</strong>
                  <br />
                  - We possess in-depth knowledge of Indian labor laws, including central and state regulations, to ensure our clients understand their obligations.
                  <br />
                  - We help clients understand the implications of various laws, such as those related to minimum wages, working hours, leave entitlements, employee benefits, and workplace safety policy.
                  <br />
                  - Managing and ensuring compliance with regulations related to employee benefits like gratuity, bonus, and other welfare schemes.
                  <br />
                  - We offer consultations to clarify any questions or concerns regarding compliance, ensuring a proactive approach to legal obligations.
                </li>
                <li>
                  <strong>Tax Compliance:</strong> We handle all aspects of tax withholding, remitting taxes to the government, and ensuring compliance with relevant tax regulations.
                </li>
                <li>
                  <strong>Deduction Management:</strong> We process deductions like Provident Fund (PF), Employee State Insurance (ESI), Professional Tax, and other employee-specific deductions.
                </li>
                <li>
                  <strong>Payment Processing:</strong> We facilitate timely and accurate employee payments through various methods like direct deposit or bank transfers.
                </li>
                <li>
                  <strong>Payslip Generation:</strong> We generate and distribute payslips to employees, providing them with detailed information about their earnings and deductions.
                </li>
                <li>
                  <strong>Compliance Reporting:</strong> We ensure compliance with all relevant payroll and tax regulations, including filing necessary returns and reports with the government.
                </li>
                <li>
                  <strong>Employee Data Management:</strong> We manage and maintain employee data, including personal information, salary details, and other relevant data.
                </li>
                <li>
                  <strong>Advisory Services:</strong> We offer guidance and support on various payroll-related matters, including tax compliance and regulatory changes.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default HR;


