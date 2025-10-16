import React from "react";
import "../styles/AboutSection.css";
import TeamSection from "./TeamSection";

function AboutSection() {
  const items = [
    {
      img: "/Vision JPG.jpg",
      title: "VISION",
      text: "To become a trusted partner in contract workforce management, enabling organizations to operate smoothly while ensuring compliance with all labour laws, minimizing risks and fostering a fair and ethical work environment."
    },
    {
      img: "./Mission JPG.jpg",
      title: "MISSION",
      text: "To empower businesses by providing seamless, legally compliant, and efficient payroll & labour compliance management solutions, ensuring fair treatment and financial security for the contract workforce."
    },
  ];

  return (
    <section className="about-section">
      {/* About Us Badge */}
      <div className="about-badge">ABOUT US</div>

      <h2 className="about-heading">
        Your trusted partner in Payroll & Compliance Management since 2010.
      </h2>

      <div className="about-content">
        <div className="about-image">
          <img
            src="https://niyamveda.com/assets/img/about.jpg"
            alt="About Us"
          />
        </div>
        <div className="about-text">
          <p>
            We <b>“Jais Business Support Services Pvt Ltd”</b> launched the
            <b> “Niyamveda”</b> initiative to offer modern, client-focused
            compliance and HR Management services across India. Niyamveda is a
            leading Payroll Compliance Management Support Service Organization &
            providing service from the last 15 years. Our commitment to deliver
            quality employer solutions has been the guiding factor in our
            development of a comprehensive menu of services; we strive to
            develop solutions that allow businesses to save time and money.
          </p>
          <p>
            We are dedicated to developing solutions that help alleviate the
            problems in payroll and payroll administration in order for
            employers to focus on more pressing issues. In addition to our staff
            and representatives being highly trained, Niyamveda believes every
            employer should be afforded the time to focus on the core
            competencies of their business and not on payroll and payroll
            compliance issues. We address those issues and problems as a part of
            our regular services for various industries.
          </p>
        </div>
      </div>

      <br/><br/><br/>

      <TeamSection />
      

      {/* Vision / Mission Section */}
      <div className="profile-section">
        <div className="vision-badge">OUR VISION & MISSION</div>

        <p className="profile-subtext">
          We are committed to innovation, excellence, and building long-term trust 
          with our clients by providing sustainable and reliable solutions.
        </p>

        <div className="profile-grid">
          {items.map((item, i) => (
            <div className="profile-card" key={i}>
              <div className="profile-img-container">
                <img src={item.img} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

