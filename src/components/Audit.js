import React,{useEffect} from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const Audit = () => {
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
              Audits & Certification Service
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
              src="https://niyamveda.com/assets/img/newimg-removebg-preview.png"
              alt="Payroll Processing & Management Services"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </Col>

          {/* Text Column */}
          <Col md="7" style={{ paddingLeft: 0, fontSize: '18px', fontWeight: 'bold',display:"flex",justifyContent:"center",marginTop:"35px",textAlign:"justify", }}>
            <p>
We offer specialized Payroll & Compliance Audits and Certification Services tailored for Indian businesses and contractors. 
Our goal is to ensure that your payroll operations are not only accurate and efficient, but also fully compliant with Indian labour laws, tax regulations, and statutory filing requirements. 
From salary disbursement to tax clearance and employee benefits, we help you stay audit-ready and legally sound.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Separate "We Offer" Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '60px 20px', marginTop: '50px' }}>
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10}>
              <h3 className="fw-bold mb-4 text-center">We Offer:</h3>
              <ul style={{ fontSize: '18px', lineHeight: '2.0',textAlign:"justify", }}>
                <li>
                  <strong>Compliance:</strong> Ensuring businesses are up-to-date with the latest labor laws and regulations, including the Factories Act, Minimum Wages Act, Employees' Provident Funds Act, and others.
                  </li>
                <li>
                  <strong>Contract and Policy Review:</strong> Drafting, reviewing, and advising on the legality of employment contracts, employee handbooks, and internal HR policies to ensure compliance with labor laws.
                </li>
                <li>
                  <strong>Disputes Resolution:</strong> Assisting in resolving labor disputes, including issues related to retrenchment, layoffs, strikes, and other employment-related conflicts.
                </li>
                <li>
                  <strong>Training and Awareness:</strong> Conducting training programs for employees and management on labor laws and best practices, to promote a culture of compliance.
                </li>
                <li>
                  <strong>Employee Benefits:</strong> Advising on the implementation and compliance with regulations related to employee benefits like provident fund, gratuity, bonus, and maternity leave.
                </li>
                <li>
                  <strong>Liaison with Statutory Authorities:</strong> Acting as a liaison between businesses and government agencies, such as labor departments, to address inquiries and facilitate compliance.
                </li>
                <li>
                  <strong>Due Diligence:</strong> Conducting due diligence reviews to assess the legal and compliance aspects of mergers, acquisitions, and other business transactions involving employees.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Audit;
