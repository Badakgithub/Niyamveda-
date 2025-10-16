import React from "react";
import { Image } from "react-bootstrap";
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  NavDropdown,
} from "react-bootstrap";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const CustomNavbar = () => {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1030,
        width: "100%",
      }}
    >
      {/* ===== Top Bar ===== */}
      <div
        style={{
          backgroundColor: "#e67e22",
          color: "white",
          padding: "10px 20px",
          fontSize: "16px",
        }}
        className="d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start"
      >
        {/* Contact Info */}
        <div className="d-flex flex-column flex-md-row align-items-center gap-2 gap-md-4 mb-2 mb-md-0">
          <span className="d-flex align-items-center">
            <FaEnvelope style={{ marginRight: "8px", fontSize: "20px",fontWeight:"bold" }} />
            info@niyamveda.com
          </span>
          <span className="d-flex align-items-center">
            <FaPhoneAlt style={{ marginRight: "8px", fontSize: "20px" }} />
            +91 240 2951-237 | 8275-237-237
          </span>
        </div>

        {/* Social Icons */}
        <div
          className="d-flex justify-content-center justify-content-md-end gap-3"
          style={{ fontSize: "20px" }}
        >
          <a href="https://x.com/niyamveda" className="text-white">
            <FaTwitter size={22} />
          </a>
          <a href="https://www.facebook.com/Niyamveda" className="text-white">
            <FaFacebookF size={22} />
          </a>
          <a href="https://www.instagram.com/niyamveda/#" className="text-white">
            <FaInstagram size={22} />
          </a>
          <a href="https://www.youtube.com/@niyamveda" className="text-white">
            <FaYoutube size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/niyamveda-195b03347/"
            className="text-white"
          >
            <FaLinkedinIn size={22} />
          </a>
        </div>
      </div>

      {/* ===== Navbar ===== */}
      <BootstrapNavbar
        bg="light"
        expand="lg"
        className="shadow-sm py-3"
        collapseOnSelect
      >
        <Container>
          <BootstrapNavbar.Brand href="/" className="d-flex align-items-center gap-2">
            <img src="/Round Only GIF.gif" alt="Logo" height="60" />
            <Image src="/English Name JPG.jpg" alt="NIYAMVEDA" style={{ width: "200px", height: "auto" }} />
          </BootstrapNavbar.Brand>

          <BootstrapNavbar.Toggle aria-controls="navbar-nav" />
          <BootstrapNavbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center gap-2 gap-lg-4 fw-bold" style={{ fontSize: "18px" }}>
              <Nav.Link href="/">Home</Nav.Link>

              <NavDropdown title="Services" id="services-dropdown">
                <NavDropdown.Item href="/services/clms">Contract Labour Management Services (CLMS)</NavDropdown.Item>
                <NavDropdown.Item href="/services/PPMS">Payroll Processing & Management Services</NavDropdown.Item>
                <NavDropdown.Item href="/services/HR">HR Statutory Compliance Management</NavDropdown.Item>
                <NavDropdown.Item href="/services/LabourLaw">Labour Law Advisory</NavDropdown.Item>
                <NavDropdown.Item href="/services/EPF">EPF & ESIC Compliance Services</NavDropdown.Item>
                <NavDropdown.Item href="/services/staffing">Staffing Services</NavDropdown.Item>
                <NavDropdown.Item href="/services/BOCW">BOCW Compliance Services</NavDropdown.Item>
                <NavDropdown.Item href="/services/Audit">Audits & Certification Services</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link href="/about">About Us</Nav.Link>

              <NavDropdown title="Quick Links" id="quicklinks-dropdown">
                <NavDropdown.Item href="https://unifiedportal-emp.epfindia.gov.in/epfo/" target="_blank" rel="noopener noreferrer">EPF Payments</NavDropdown.Item>
                <NavDropdown.Item href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/" target="_blank" rel="noopener noreferrer">EPF UAN Members Portal</NavDropdown.Item>
                <NavDropdown.Item href="https://passbook.epfindia.gov.in/MemberPassBook/login" target="_blank" rel="noopener noreferrer">EPF Members Passbook</NavDropdown.Item>
                <NavDropdown.Item href="https://portal.esic.gov.in/EmployerPortal/ESICInsurancePortal/Portal_Loginnew.aspx" target="_blank" rel="noopener noreferrer" >ESIC Employers</NavDropdown.Item>
                <NavDropdown.Item href="https://portal.esic.gov.in/ESICInsurance1/RevenueOne/MonthlyContribution/eChallan.aspx" target="_blank" rel="noopener noreferrer">ESIC Payments</NavDropdown.Item>
                <NavDropdown.Item href="https://portal.esic.gov.in/EmployeePortal/login.aspx" target="_blank" rel="noopener noreferrer">ESIC Employee Portal</NavDropdown.Item>
                <NavDropdown.Item href="https://public.mlwb.in/public/login/estb" target="_blank" rel="noopener noreferrer">Maha LWF Establishment Login</NavDropdown.Item>
                <NavDropdown.Item href="https://public.mlwb.in/public/login/mbr" target="_blank" rel="noopener noreferrer">Maha LWF Employee Login</NavDropdown.Item>
                <NavDropdown.Item href="https://uidai.gov.in/en/my-aadhaar/get-aadhaar.html" target="_blank" rel="noopener noreferrer">UIDAI Aadhar Card Update</NavDropdown.Item>
                <NavDropdown.Item href="https://www.incometax.gov.in/iec/foportal/" target="_blank" rel="noopener noreferrer">Income Tax e-filings & e-verify</NavDropdown.Item>

                {/* Nested Dropdown */}
                <NavDropdown title="PTRC Payments" id="ptrc-payments-dropdown" drop="end">
                  <NavDropdown.Item href="https://mahagst.gov.in/en" target="_blank" rel="noopener noreferrer">Maharashtra</NavDropdown.Item>
                  <NavDropdown.Item href="https://pt.kar.nic.in/" target="_blank" rel="noopener noreferrer">Karnataka</NavDropdown.Item>
                  <NavDropdown.Item href="https://commercialtax.gujarat.gov.in/vatwebsite/home/home.jsp" target="_blank" rel="noopener noreferrer">Gujarat</NavDropdown.Item>
                  <NavDropdown.Item href="https://delhitradetax.delhi.gov.in/" target="_blank" rel="noopener noreferrer">Delhi</NavDropdown.Item>
                </NavDropdown>
              </NavDropdown>

              <Nav.Link href="/latest">Latest Updates</Nav.Link>
              <Nav.Link href="/contact">Contact</Nav.Link>
            </Nav>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>
    </header>
  );
};

export default CustomNavbar;

