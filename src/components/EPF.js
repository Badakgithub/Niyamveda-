import React,{useEffect} from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const EPF = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div style={{ backgroundColor: '#fff6f0', padding: '120px 0px' }}>
      <Container>
        {/* Heading */}
        <Row className="justify-content-center mb-4">
          <Col xs="auto">
            <h2 className="fw-bold text-center" style={{ fontSize: '2.2rem' }}>
              EPF & ESIC Compliance Services
            </h2>
          </Col>
        </Row>
        <br/>
        <br/>

        {/* Image and Text Side-by-Side */}
        <Row className="align-items-start gx-4">
          {/* Image Column */}
          <Col md="5" style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <Image
              src="https://niyamveda.com/assets/img/eecs1-removebg-preview.png"
              alt="Payroll Processing & Management Services"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </Col>

          {/* Text Column */}
          <Col md="7" style={{ paddingLeft: 0, fontSize: '18px', fontWeight: 'bold',display:"flex",justifyContent:"center",marginTop:"35px",textAlign:"justify", }}>
            <p>
We offer comprehensive EPF (Employee Provident Fund) and ESIC (Employee State Insurance Corporation) compliance services, ensuring businesses meet their statutory obligations and avoid penalties. 
This includes registration, contribution remittance, record-keeping, and support for employees and audits.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Separate "We Offer" Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '60px 20px', marginTop: '50px' }}>
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10}>
              <h3 className="fw-bold mb-4 text-center">Key Aspects of our EPF & ESIC Compliance Services:</h3>
              <ul style={{ fontSize: '18px', lineHeight: '2.0',textAlign:"justify", }}>
                <li>
                  <strong>Registration and Amendments:</strong> We handle the registration and amendments for both EPF and ESIC, ensuring businesses are properly registered with the relevant authorities.
                  </li>
                <li>
                  <strong>Contribution Remittance:</strong> We ensure timely and accurate remittance of monthly contributions for both EPF and ESIC, including for employees and employers, as per statutory requirements.
                </li>
                <li>
                  <strong>Record Keeping:</strong> We maintain accurate records of all EPF and ESIC contributions, employee details, and other relevant information to ensure compliance and facilitate audits.
                </li>
                <li>
                  <strong>Employee Support:</strong> We assist employees with their EPF and ESIC-related queries, including UAN (Universal Account Number) issues, withdrawals, and pension claims.
                </li>
                <li>
                  <strong>Audit Support:</strong> We provide assistance during EPF and ESIC audits, ensuring businesses are well-prepared and compliant with the requirements.
                </li>
                <li>
                  <strong>Legal and Regulatory Support:</strong> We stay updated with the latest legal and regulatory changes related to EPF and ESIC, providing businesses with expert guidance and support.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default EPF;
