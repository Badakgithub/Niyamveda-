import React from "react";
import { Container, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/ServicesSection.css";

const services = [
  {
    title: "Contract Labour Management Services (CLMS)",
    img: "https://niyamveda.com/assets/img/c1-removebg-preview.png",
    link: "/services/clms",
  },
  {
    title: "Payroll Processing & Management Services",
    img: "https://niyamveda.com/assets/img/payrolll-removebg-preview.png",
    link: "/services/PPMS",
  },
  {
    title: "HR Statutory Compliance Management",
    img: "https://niyamveda.com/assets/img/hrcs-removebg-preview.png",
    link: "/services/HR",
  },
  {
    title: "Labour Law Advisory",
    img: "https://niyamveda.com/assets/img/law1-removebg-preview.png",
    link: "/services/LabourLaw",
  },
  {
    title: "EPF & ESIC Compliance Services",
    img: "https://niyamveda.com/assets/img/eecs1-removebg-preview.png",
    link: "/services/EPF",
  },
  {
    title: "Staffing Services",
    img: "https://niyamveda.com/assets/img/staffser1-removebg-preview.png",
    link: "/services/staffing",
  },
  {
    title: "BOCW (Building & Constructions Workers) Compliance Services",
    img: "https://niyamveda.com/assets/img/bocw-removebg-preview.png",
    link: "/services/BOCW",
  },
  {
    title: "Audits & Certification Service",
    img: "https://niyamveda.com/assets/img/newimg-removebg-preview.png",
    link: "/services/Audit",
  },
];

const ServicesSection = () => {
  return (
    <Container className="text-center my-5">
      <Badge
        bg="transparent"
        className="mb-4 px-4 py-3 rounded-pill"
        style={{
          border: "2px solid orange",
          backgroundColor: "rgba(232, 155, 13, 0.99)",
          color: "orange",
          fontSize: "1.2rem",
          fontWeight: "600",
        }}
      >
        SERVICES
      </Badge>

     

      <div className="nv-services-grid">
        {services.map((service, idx) => (
          <div key={idx} className="nv-services-col">
            <Link
              to={service.link}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="nv-service-card shadow-lg p-3">
                <div className="nv-service-card-body">
                  <div className="nv-service-card-img">
                    <img src={service.img} alt={service.title} />
                  </div>
                  <div className="nv-service-card-title">
                    {service.title}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default ServicesSection;


