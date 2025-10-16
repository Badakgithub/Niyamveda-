import React,{useEffect} from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const StaffingServices = () => {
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
              Staffing Services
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
              src="https://niyamveda.com/assets/img/staffser1-removebg-preview.png"
              alt="Payroll Processing & Management Services"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </Col>

          {/* Text Column */}
          <Col md="7" style={{ paddingLeft: 0, fontSize: '18px', fontWeight: 'bold',display:"flex",justifyContent:"center",marginTop:"35px",textAlign:"justify", }}>
            <p>
We offer comprehensive staffing services to help businesses find and retain the right talent. Our services encompass various aspects of the staffing process, including sourcing, screening, hiring, and managing employees, both on a temporary and permanent basis. 
We tailor our solutions to meet the specific needs of each client, ensuring a seamless and efficient recruitment process.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Separate "We Offer" Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '60px 20px', marginTop: '50px' }}>
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10}>
              <h3 className="fw-bold mb-4 text-center">Here's a more detailed breakdown of our services:</h3>
              <ul style={{ fontSize: '18px', lineHeight: '2.0',textAlign:"justify", }}>
                <li>
                  <strong>Recruitment & Sourcing:</strong> We actively search for qualified candidates through various channels, including online job boards, social media, networking, and referrals.
                  </li>
                <li>
                  <strong>Screening & Assessment:</strong> We conduct thorough screening processes to identify the bestfit candidates based on skills, experience, and cultural fit.
                </li>
                <li>
                  <strong>Hiring & Onboarding:</strong> We assist with the hiring process, including offer negotiations and onboarding procedures to ensure a smooth transition for new employees.
                </li>
                <li>
                  <strong>Temporary & Contract Staffing:</strong> We provide temporary staffing solutions for projects, peak seasons, or short-term needs, and also offer contract staffing for longer-term assignments.
                </li>
                <li>
                  <strong>Permanent Staffing:</strong> We help businesses find and hire permanent employees who will contribute to their long-term growth and success.
                </li>
                <li>
                  <strong>Human Resources Consulting:</strong> We offer HR consulting services, including workforce planning, employee relations, and training and development, to help businesses optimize their staffing strategies.
                </li>
                <li>
                  <strong>Managed Service Providers:</strong> We can take on full responsibility for managing a client's staffing needs, including sourcing, screening, and managing temporary and contract workers.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default StaffingServices;
