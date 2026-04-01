import React from "react";
import './Skills.css';


function Skills() {
  return (
    <>
      <section className="skillsSection">
        <div className="container-fluid mt-5 pt-4">
          <div className="container">
            <div className="row g-4 justify-content-center">
              <div className="text-center mb-5">
                <h2 className="skilssHeading fw-bold display-5 display-md-6">My Skills</h2>
                <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
                  I bring a diverse set of skills to the table, combining
                  technical expertise with creative problem- <br />
                  solving and a strong commitment to quality. My skillset
                  enables me to take on a wide range of <br />
                  projects, from frontend development to backend programming,
                  with a focus on delivering efficient, <br /> user-friendly,
                  and scalable solutions.
                </p>
              </div>
            </div>

            <div className="row g-4 justify-content-center">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="cards border border-2 mb-5 p-4 rounded-4 shadow">
                  <h4>HTML</h4>
                  <p className="fs-5 fs-sm-6 fs-md-6">
                    I create well-structured, semantic HTML layouts that serve
                    as the backbone of any responsive and accessible web page.
                  </p>
                  <div className="progress">
                    <div
                      className="progress-bar fs-6"
                      role="progressbar"
                      style={{ width: "80%" }}
                    >
                      80%
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>CSS</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I style web pages with modern CSS techniques, including
                  Flexbox, Grid, and responsive design for all screen sizes.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "70%" }}
                  >
                    70%
                  </div>
                </div>
               </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>JavaScript</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I build interactive and dynamic functionality using JavaScript
                  to improve user experience and responsiveness.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "65%" }}
                  >
                    65%
                  </div>
                </div>
               </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                  <h4>React</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I develop scalable single-page applications using React and
                  reusable components for fast, dynamic web apps.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "75%" }}
                  >
                    75%
                  </div>
                </div>
              </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>Node.js</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I use Node.js to build fast and scalable backend applications
                  with efficient handling of asynchronous operations.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "70%" }}
                  >
                    70%
                  </div>
                </div>
               </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>Express.js</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  With Express.js, I develop RESTful APIs and backend logic for smooth frontend database communication.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "70%" }}
                  >
                    70%
                  </div>
                </div>
               </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>MongoDB</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I work with MongoDB to create flexible, NoSQL databases that
                  store data in JSON-like formats for modern applications.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "60%" }}
                  >
                    60%
                  </div>
                </div>
               </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-12">
               <div className="cards  border border-2 mb-5 p-4 rounded-4 shadow">
                 <h4>Bootstrap</h4>
                <p className="fs-5 fs-sm-6 fs-md-6">
                  I use Bootstrap to design responsive, mobile-first web
                  interfaces with pre-built components and consistent styling.
                </p>
                <div className="progress">
                  <div
                    className="progress-bar fs-6"
                    role="progressbar"
                    style={{ width: "90%" }}
                  >
                    90%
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

export default Skills;
