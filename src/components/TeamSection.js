import React from "react";
import { Container, Card, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const teamMembers = [
  {
    name: "Ravindra R.Jaiswal",
    title: "Director - Compliance",
    info: "Ensures that the organization adheres to all legal, regulatory, and internal policies while promoting ethical conduct and minimizing compliance risks.",
    img: "/Ravindra.jpg",
  },
  {
    name: "Shailesh S.Joshi",
    title: "Director - Operations",
    info: "Oversees daily operations, streamlines processes, and drives efficiency to align business activities with strategic goals.",
    img: "/Shailesh3.jpg",
  },
  {
    name: "Mahendra R.Jaiswal",
    title: "Director - Administration",
    info: "Oversees administrative functions, streamlines office operations, and ensures smooth organizational processes across all departments.",
    img: "/Mahendra2.jpg",
  },
];

const TeamSection = () => {
  return (
    <Container className="my-5">
      {/* Section Heading */}
      <div className="text-center mb-5">
        <Badge
          bg="transparent"
          className="client-base-badge px-4 py-3 rounded-pill"
          style={{
            border: "2px solid orange",
            backgroundColor: "rgba(232, 155, 13, 0.99)",
            color: "orange",
            fontSize: "1.2rem",
            fontWeight: "600",
          }}
        >
          LEADERSHIP TEAM
        </Badge>
      </div>

      {/* Team Cards */}
      <div className="team-row">
        {teamMembers.map((member, index) => (
          <Card
            key={index}
            className="team-card border-0 rounded-4 shadow-lg overflow-hidden text-center"
          >
            {/* Photo */}
            <Card.Img
              variant="top"
              src={member.img}
              alt={member.name}
              className="team-image"
            />

            {/* Name & Title */}
            <Card.Body className="py-3">
              <Card.Title className="fw-bold mb-1" style={{ fontSize: "1.1rem" }}>
                {member.name}
              </Card.Title>
              <Card.Text className="text-muted" style={{ fontSize: "16px",fontWeight:"bold" }}>
                {member.title}
              </Card.Text>
            </Card.Body>

            {/* Hover Info Overlay */}
            {/* <div className="team-overlay">
              <div className="overlay-content">
                <p
                  className="text-white"
                  style={{ fontSize: "14px", lineHeight: "1.4",fontWeight:"bold"}}
                >
                  {member.info}
                </p>
              </div>
            </div> */}
          </Card>
        ))}
      </div>

      {/* Styles */}
      <style jsx>{`
        .team-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          justify-items: center;
        }

        .team-card {
          width: 100%;
          max-width: 320px;
          height: 400px;
          border-radius: 1rem;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          background-color: #fff;
        }

        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 35px rgba(0, 0, 0, 0.25);
        }

        .team-image {
          width: 100%;
          height: 280px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .team-card:hover .team-image {
          transform: scale(1.03); /* subtle zoom on hover */
        }

        /* Hover overlay for info only */
        // .team-overlay {
        //   position: absolute;
        //   inset: 0;
        //   background: rgba(0, 0, 0, 0.75);
        //   display: flex;
        //   justify-content: center;
        //   align-items: center;
        //   border-radius: 1rem;
        //   opacity: 0;
        //   transition: opacity 0.4s ease;
        //   padding: 15px;
        //   text-align: center;
        // }

        // .team-card:hover .team-overlay {
        //   opacity: 1;
        // }

        .overlay-content {
          transform: translateY(20px);
          transition: transform 0.4s ease;
        }

        .team-card:hover .overlay-content {
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 992px) {
          .team-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .team-row {
            grid-template-columns: 1fr;
          }
          .team-card {
            max-width: 100%;
            height: auto;
          }
          .team-image {
            height: 260px;
          }
        }
      `}</style>
    </Container>
  );
};

export default TeamSection;
