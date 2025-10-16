import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomNavbar from "./components/Header";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import ServicesSection from "./components/ServicesSection";
import IndustriesSection from "./components/IndustriesSection";
import Footer from "./components/Footer";

// New service pages
import CLMS from "./components/CLMS";
import PPMS from "./components/PPMS";
import HR from "./components/HR";
import LabourLaw from "./components/LabourLaw";
import EPF from "./components/EPF";
import StaffingServices from "./components/StaffingServices";
import BOCW from "./components/BOCW";
import Audit from "./components/Audit";
import AboutSection from "./components/AboutSection";
import Contact from "./components/Contact"
import UpdatesSection from "./components/UpdatesSection";
import LatestUpdate from "./components/LatestUpdate";



function App() {
  return (
    <Router>
      <CustomNavbar />

      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <br />
              <br />
              <StatsSection />
              <br />
              <ServicesSection />
              <br />
              <UpdatesSection />
              <br/>
              <IndustriesSection />
            </>
          }
        />

        {/* Service pages */}
        <Route path="/services/clms" element={<CLMS />} />
        <Route path="/services/PPMS" element={<PPMS />} />
        <Route path="/services/HR" element={<HR />} />
        <Route path="/services/LabourLaw" element={<LabourLaw/>}/>
        <Route path="/services/EPF" element={<EPF />}/>
        <Route path="/services/staffing" element={<StaffingServices/>}/>
        <Route path="/services/BOCW" element={<BOCW />}/>
        <Route path="/services/Audit" element={<Audit />}/>


         <Route path="/about" element={<AboutSection />}/>
         <Route path="/updates" element={<UpdatesSection/>}/>
         <Route path="/latest" element={<LatestUpdate/>}/>
         <Route path="/contact" element={<Contact />}></Route>
      </Routes>


      {/* Footer will now appear on every page */}
      <Footer />
    </Router>
  );
}

export default App;
