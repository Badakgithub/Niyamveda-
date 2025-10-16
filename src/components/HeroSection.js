import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaPlayCircle, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const navigate = useNavigate();

  const handleOpenVideo = () => setShowVideo(true);
  const handleCloseVideo = () => setShowVideo(false);

  const handleGetStarted = () => {
    navigate("/contact");
  };

  return (
    <div style={{ backgroundColor: "#e0e0e0", padding: "120px 20px" }}>
      <Container>
        <Row className="align-items-center">
          {/* ===== Left Side (Text) ===== */}
          <Col
            md={6}
            xs={12}
            className="text-center text-md-start mb-4 mb-md-0"
          >
            <h1
              style={{
                fontWeight: "bold",
                fontSize: "48px",
                textTransform: "uppercase",
                lineHeight: 1.2,
              }}
            >
              Welcome to{" "}
              <span style={{ color: "#000", textTransform: "uppercase" }}>
                Niyamveda
              </span>
            </h1>
            <p
              style={{
                fontSize: "22px",
                marginTop: "15px",
              }}
            >
              Complete Payroll & Compliance Management Services Platform,
              <br />
              We ensure every pay run is{" "}
              <strong>Accurate, Efficient, Compliant</strong> and stress free.
            </p>

            {/* Buttons */}
            <div
              style={{
                marginTop: "30px",
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
                justifyContent: "center",
                justifyContent: "flex-start",
              }}
            >
              <Button
                style={{
                  backgroundColor: "#e67e22",
                  border: "none",
                  padding: "12px 28px",
                  fontSize: "18px",
                  borderRadius: "6px",
                }}
                onClick={handleGetStarted}
              >
                Get Started
              </Button>

              <Button
                variant="light"
                style={{
                  border: "2px solid #e67e22",
                  color: "#000",
                  fontWeight: "500",
                  padding: "12px 20px",
                  fontSize: "18px",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                onClick={handleOpenVideo}
              >
                <FaPlayCircle color="#e67e22" size={22} />
                Watch Video
              </Button>
            </div>
          </Col>

          {/* ===== Right Side (Image) ===== */}
          <Col md={6} xs={12} className="text-center">
            <img
              src="https://niyamveda.com/assets/homepagenew-removebg-preview.png"
              alt="Illustration"
              style={{
                maxWidth: "100%",
                height: "auto",
                marginTop: "20px", // add spacing on mobile
              }}
            />
          </Col>
        </Row>
      </Container>

      {/* ===== Rectangle Video Overlay ===== */}
      {showVideo && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            padding: "10px",
          }}
        >
          <div
            style={{
              background: "#000",
              padding: "20px",
              borderRadius: "12px",
              width: "100%",
              maxWidth: "900px",
              position: "relative",
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseVideo}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                fontSize: "25px",
                background: "transparent",
                border: "none",
                color: "white",
                cursor: "pointer",
              }}
            >
              <FaTimes />
            </button>

            {/* Video */}
            <video
              width="100%"
              height="auto"
              controls
              autoPlay
              style={{ borderRadius: "8px", objectFit: "cover" }}
            >
              <source src="/Latest.mp4" type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;

