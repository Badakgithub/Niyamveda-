// import React from "react";
// import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
// import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

// const Contact = () => {
//   return (
//     <Container className="py-5">
//       <h2 className="text-center mb-4 fw-bold">
//         Need Help? <span className="text-warning">Contact Us</span>
//       </h2>
//       <Row className="g-4">
//         {/* Left Side - Contact Info */}
//         <Col md={5}>
//           <Card className="p-5 shadow-lg border-0 rounded-4">
//             <div className="mb-4">
//               <FaMapMarkerAlt size={28} className="me-3 text-warning" />
//               <strong className="fs-5">Address</strong>
//               <p className="mt-2 text-muted">
//                 3, 1st Floor, Sukrut Apartment, 30, Nandigram Colony,<br />
//                 Opp. Gajanan Maharaj Mandir,<br />
//                 Chh. Sambhajinagar (Aurangabad) – 431001
//               </p>
//             </div>

//             <div className="mb-4">
//               <FaPhoneAlt size={28} className="me-3 text-warning" />
//               <strong className="fs-5">Call Us</strong>
//               <p className="mt-2 text-muted">+91240 2951-237 | 8275-237-237</p>
//             </div>

//             <div className="mb-4">
//               <FaEnvelope size={28} className="me-3 text-warning" />
//               <strong className="fs-5">Email Us</strong>
//               <p className="mt-2 text-muted">info@niyamveda.com</p>
//             </div>

//             <div>
//               <FaPhoneAlt size={28} className="me-3 text-warning" />
//               <strong className="fs-5">Marketing & Business Enquiries</strong>
//               <p className="mt-2 text-muted">
//                 +9595403238 | 9923342121 | 9823292121
//               </p>
//             </div>
//           </Card>
//         </Col>

//         {/* Right Side - Contact Form */}
//         <Col md={7}>
//           <Card className="p-5 shadow-lg border-0 rounded-4">
//             <Form>
//               <Row>
//                 <Col md={6} className="mb-4">
//                   <Form.Control 
//                     type="text" 
//                     placeholder="Your Name"
//                     className="py-3 fs-6 border-0 shadow-sm rounded-3"
//                   />
//                 </Col>
//                 <Col md={6} className="mb-4">
//                   <Form.Control 
//                     type="email" 
//                     placeholder="Your Email"
//                     className="py-3 fs-6 border-0 shadow-sm rounded-3"
//                   />
//                 </Col>
//               </Row>

//               <Form.Group className="mb-4">
//                 <Form.Control 
//                   type="text" 
//                   placeholder="Subject"
//                   className="py-3 fs-6 border-0 shadow-sm rounded-3"
//                 />
//               </Form.Group>

//               <Form.Group className="mb-4">
//                 <Form.Control 
//                   as="textarea" 
//                   rows={5} 
//                   placeholder="Message"
//                   className="fs-6 border-0 shadow-sm rounded-3"
//                 />
//               </Form.Group>

//               <Button 
//                 variant="warning" 
//                 className="text-white px-5 py-3 fw-bold rounded-pill shadow-sm"
//                 type="submit"
//                 style={{ transition: "all 0.3s ease" }}
//                 onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
//                 onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
//               >
//                 Send Message
//               </Button>
//             </Form>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Contact;






import React, { useRef } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import emailjs from "emailjs-com";

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_os4jbbr",    // 🔹 Replace with your EmailJS Service ID
        "template_uql6ql6",   // 🔹 Replace with your Template ID
        formRef.current,
        "ert2CZno8rA-betds"     // 🔹 Replace with your Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error(error.text);
          alert("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4 fw-bold">
        Need Help? <span className="text-warning">Contact Us</span>
      </h2>
      <Row className="g-4">
        {/* Left Side - Contact Info */}
        <Col md={5}>
          <Card className="p-5 shadow-lg border-0 rounded-4">
            <div className="mb-4">
              <FaMapMarkerAlt size={28} className="me-3 text-warning" />
              <strong className="fs-5">Address</strong>
              <p className="mt-2 text-muted">
                3, 1st Floor, Sukrut Apartment, 30, Nandigram Colony,<br />
                Opp. Gajanan Maharaj Mandir,<br />
                Chh. Sambhajinagar (Aurangabad) – 431001
              </p>
            </div>

            <div className="mb-4">
              <FaPhoneAlt size={28} className="me-3 text-warning" />
              <strong className="fs-5">Call Us</strong>
              <p className="mt-2 text-muted">+91240 2951-237 | 8275-237-237</p>
            </div>

            <div className="mb-4">
              <FaEnvelope size={28} className="me-3 text-warning" />
              <strong className="fs-5">Email Us</strong>
              <p className="mt-2 text-muted">info@niyamveda.com</p>
            </div>

            <div>
              <FaPhoneAlt size={28} className="me-3 text-warning" />
              <strong className="fs-5">Marketing & Business Enquiries</strong>
              <p className="mt-2 text-muted">
                +9595403238 | 9923342121 | 9823292121
              </p>
            </div>
          </Card>
        </Col>

        {/* Right Side - Contact Form */}
        <Col md={7}>
          <Card className="p-5 shadow-lg border-0 rounded-4">
            <Form ref={formRef} onSubmit={sendEmail}>
              <Row>
                <Col md={6} className="mb-4">
                  <Form.Control
                    type="text"
                    name="user_name"
                    placeholder="Your Name"
                    className="py-3 fs-6 border-0 shadow-sm rounded-3"
                    required
                  />
                </Col>
                <Col md={6} className="mb-4">
                  <Form.Control
                    type="email"
                    name="user_email"
                    placeholder="Your Email"
                    className="py-3 fs-6 border-0 shadow-sm rounded-3"
                    required
                  />
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Control
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className="py-3 fs-6 border-0 shadow-sm rounded-3"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="message"
                  placeholder="Message"
                  className="fs-6 border-0 shadow-sm rounded-3"
                  required
                />
              </Form.Group>

              <Button
                variant="warning"
                className="text-white px-5 py-3 fw-bold rounded-pill shadow-sm"
                type="submit"
                style={{ transition: "all 0.3s ease" }}
                onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                Send Message
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
// very important 
// From: {{user_name}} ({{user_email}})
// Subject: {{subject}}
// Message:{{message}}



