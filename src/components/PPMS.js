import React,{useEffect} from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

const PPMS = () => {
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
              Payroll Processing & Management Services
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
              src="https://niyamveda.com/assets/img/payrolll-removebg-preview.png"
              alt="Payroll Processing & Management Services"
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
              Our Payroll Processing & Management Services provide comprehensive solutions to simplify and streamline your payroll operations, ensuring accurate and timely payment of employees while adhering to all legal and regulatory requirements. 
              We handle everything from calculating gross and net salaries, processing deductions like taxes and benefits, to generating payslips, form 16 and ensuring compliance with relevant laws.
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
                  <strong>Accurate Payroll Calculation:</strong> We meticulously calculate salaries, including gross pay, deductions (TDS, PF, ESI, etc.), and net pay, ensuring accuracy and compliance.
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

export default PPMS;

