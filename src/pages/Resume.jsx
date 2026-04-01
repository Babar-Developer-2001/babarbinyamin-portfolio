import React from "react";
import "./Resume.css";
import resume from "../assets/resume/Babar_Binyamin_Frontend_Developer.pdf";
import { FaFilePdf } from "react-icons/fa6";

function Resume() {
  return (
    <>
      <div className="container-fluid mt-4 mb-5">
        <div className="container">
          <div className="row text-center mb-5 py-4">
            <h2 className="resumeHeading fw-bold display-5 display-md-6">
              Resume
            </h2>

            <p className="fs-5 fs-sm-6 fs-md-6 mt-2">
              I’m a React Front-End Developer skilled in building fast,
              responsive, and user-friendly <br /> web interfaces using
              React.js, JavaScript, HTML, and CSS.
            </p>
            <div className="col-12 mt-3 ">
              <a href={resume} download className="btn resumeBtn rounded-pill">
                <FaFilePdf className="fs-4" /> Download Resume
              </a>
            </div>
          </div>

          <div className="row mb-4">
            <h2>Work Experience</h2>
            <p class="text-muted fs-5 fs-sm-6 fs-md-6">
              Experienced in developing modern, responsive frontend interfaces
              using React.js, JavaScript, HTML, and CSS, ensuring smooth
              performance and great user experience.
            </p>
          </div>
          <div className="row mb-5">
            <div className="col-md-3">
              <h4>
                Front-End Web <br />
                Developer
              </h4>
              <span className="resumeDates fs-5 fs-sm-6 fs-md-6">
                2025 - Present
              </span>
            </div>
            <div className="col-md-9 custom-border px-5">
              <h5 className="fw-bold">Key Responsibilities</h5>
              <p className="fs-5 fs-sm-6 fs-md-6">
                Developing responsive and interactive websites using HTML, CSS,
                JavaScript, and React.js. Collaborating with back-end teams to
                integrate APIs and optimize user experience.
              </p>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-md-3">
              <h4>Junior PHP Developer</h4>
              <span className="resumeDates fs-5 fs-sm-6 fs-md-6">
                2024 - 2025
              </span>
            </div>
            <div className="col-md-9 custom-border px-5">
              <h5 className="fw-bold">Junior PHP Developer</h5>
              <p className="fs-5 fs-sm-6 fs-md-6">
                As a PHP Web Developer, I am responsible for creating and
                maintaining dynamic websites and web applications using PHP and
                MySQL. I focus on writing efficient, secure code, and work with
                frameworks like Laravel to build robust back-end systems. I
                collaborate with front-end developers to ensure seamless user
                interactions.
              </p>
            </div>
          </div>

          <div className="row mb-4">
            <h2>My Education</h2>
            <p class="text-muted fs-5 fs-sm-6 fs-md-6">
              I have a strong educational background in web development and
              design. Completed coursework in web development, focusing on
              modern technologies like ReactJs and JavaScript.
            </p>
          </div>
          <div className="row mb-5">
            <div className="col-md-3">
              <h4>Islamia Uninersity Of Bahawalpur</h4>
              <span className="resumeDates fs-5 fs-sm-6 fs-md-6">
                2020 - 2024
              </span>
            </div>
            <div className="col-md-9 custom-border px-5">
              <h5 className="fw-bold">Bachelor in Information Technology</h5>
              <p className="fs-5 fs-sm-6 fs-md-6">
                Studied core IT subjects with hands-on experience in web
                development and programming.
              </p>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-md-3">
              <h4>Allama Iqbal College Bahawalpur</h4>
              <span className="resumeDates fs-5 fs-sm-6 fs-md-6">
                2018 - 2020
              </span>
            </div>
            <div className="col-md-9 custom-border px-5">
              <h5 className="fw-bold">Intermediate in Pre-Engineering</h5>
              <p className="fs-5 fs-sm-6 fs-md-6">
                Studied mathematics, physics, and chemistry as a foundation for
                engineering and technology fields.
              </p>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-md-3">
              <h4>Muhammadan Model School Bahawalpur</h4>
              <span className="resumeDates fs-5 fs-sm-6 fs-md-6">
                2016 - 2018
              </span>
            </div>
            <div className="col-md-9 custom-border px-5">
              <h5 className="fw-bold">Matricullation in Science</h5>
              <p className="fs-5 fs-sm-6 fs-md-6">
                Completed secondary education with a focus on science subjects
                including physics, chemistry, and mathematics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Resume;
