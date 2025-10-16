import React,{useEffect} from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const BOCW = () => {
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
              BOCW (Building & Constructions Workers) Compliance Services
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
              src="https://niyamveda.com/assets/img/bocw-removebg-preview.png"
              alt="Payroll Processing & Management Services"
              style={{ width: '100%', maxWidth: '420px', height: 'auto' }}
            />
          </Col>

          {/* Text Column */}
          <Col md="7" style={{ paddingLeft: 0, fontSize: '18px', fontWeight: 'bold',display:"flex",justifyContent:"center",marginTop:"35px",textAlign:"justify", }}>
            <p>
We offer Building and Other Construction Workers (BOCW) compliance services to ensure your construction business complies with the BOCW Act, which aims to protect workers' safety, health, and welfare. 
This includes registration with the local BOCW board, maintaining records of worker details, and adhering to health and safety standards. We also help with the BOCW welfare fund cess and related compliances.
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
                  <strong>BOCW Registration:</strong> We assist with the mandatory registration of your business under the BOCW Act, ensuring you meet the requirements for businesses employing 10 or more construction workers.
                  </li>
                <li>
                  <strong>Record Keeping:</strong> We help you maintain accurate records of worker details, wages, employment, and safety measures as required by the BOCW Act.
                </li>
                <li>
                  <strong>Record of Compliances:</strong> We help in maintaining and updating all the necessary compliances records of the BOCW Act, so that you can easily present them to the authorized officials for any audit or inspection.
                </li>
                <li>
                  <strong>Expert Guidance:</strong> We provide expert advice and support throughout the process, ensuring that your business remains compliant with all relevant regulations.
                </li>
                <li>
                  <strong>Penalties for Non-Compliance:</strong> Failure to comply with the BOCW Act can result in fines and penalties for your company, so it is essential to stay on top of compliance regulations.
                </li>
                <li>
                  <strong>Annual Return Filing:</strong> Filing the Annual Return with the BOCW Board is a mandatory requirement for all registered establishments.
                </li>
                <li>
                    By utilizing our BOCW compliance services, you can avoid penalties, ensure worker welfare, and comply with the requirements of the Building and Other Construction Workers Act.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default BOCW;
