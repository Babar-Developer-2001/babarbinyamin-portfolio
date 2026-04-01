import React from "react";
import "./About.css";
// import babar from "../assets/images/babar.jpg";
import aboutImg from "../assets/images/aboutImg.jpeg";

import {
  FaUser,
  FaPhone,
  FaBirthdayCake,
  FaEnvelope,
  FaBriefcase,
  FaFlag,
} from "react-icons/fa";

function About() {
  return (
    <>
      <section className="aboutSection ">
        <div className="container-fluid mt-4 mb-5">
          <div className="container py-5">
            <div className="row py-4">
              <h2 className="aboutSectionHeading text-center fw-bold display-5 display-md-6">
                About
              </h2>
              <p className="text-center fs-5 fs-sm-6 fs-md-6 mb-5 mt-2">
                I’m a passionate React and Front-End Developer skilled in
                creating fast, responsive, and user-friendly <br /> web
                interfaces using React.js, JavaScript, HTML, and CSS.
              </p>
            </div>
            <div className="row align-items-center mainRow">
              <div className="col-lg-5 col-md-6 col-12 imgBox">
                <img
                  src={aboutImg}
                  alt="About-img"
                  className="img-fluid rounded shadow"
                />
              </div>
              <div className="col-lg-7 col-md-6 col-12 mt-3 textBox">
                <h3>Frontend Developer</h3>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I specialize in building fast, responsive, and visually
                  engaging user interfaces using modern frontend technologies.
                  My work focuses on clean structure, smooth interactions, and
                  highly optimized performance. 
                </p>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I enjoy turning complex problems into simple, elegant
                  solutions and always keep a strong focus on writing clean and
                  maintainable code.
                </p>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  Over time, I have worked with modern technologies, frameworks,
                  and tools to create projects that solve real-world problems.
                  My goal is to continuously grow as a developer while
                  contributing to meaningful projects that make an impact.
                </p>
                <p className="fs-5 fs-sm-6 fs-md-6 mb-4">
                  Here some of my detail given below:
                </p>

                <div className="col-12 detailsBox rounded border border-2 py-4 px-3 mt-4">
                  <div className="row">
                    <div className="col-md-6 col-12 ">
                      <p>
                        <FaUser className="me-2" />
                        <strong>Name:</strong> Babar Binyamin
                      </p>
                      <p>
                        <FaBirthdayCake className="me-2" />
                        <strong>Age:</strong> 24 Years
                      </p>
                      <p>
                        <FaBriefcase className="me-2" />
                        <strong>Occupation:</strong> Frontend Web Developer
                      </p>
                    </div>
                    <div className="col-md-6 col-12">
                      <p>
                        <FaPhone className="me-2" />
                        <strong>Phone:</strong> +923097313526
                      </p>
                      <p>
                        <FaEnvelope className="me-2" />
                        <strong>Email:</strong> babarbinyamin2001@gmail.com
                      </p>
                      <p>
                        <FaFlag className="me-2" />
                        <strong>Nationality:</strong> Pakistan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
