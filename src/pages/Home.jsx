import React, { useState, useEffect } from "react";
import "./Home.css";
import hero from "../assets/images/hero.webp";
import { Link } from "react-router-dom";
function Home() {
  const [experience, setExperience] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);

  // EXPERIENCE COUNTER
  useEffect(() => {
    const expInterval = setInterval(() => {
      if (experience < 3) {
        setExperience(experience + 1);
        //  you can use this below line instead of upper line
        //  setExperience(prev => prev + 1);
      }
    }, 120);

    return () => {
      clearInterval(expInterval);
    };
  }, [experience]);

  // PROJECTS COUNTER

  useEffect(() => {
    const projInterval = setInterval(() => {
      if (projects < 10) {
        setProjects(projects + 1);
      }
    }, 50);

    return () => {
      clearInterval(projInterval);
    };
  }, [projects]);

  // CLIENTS COUNTER

  useEffect(() => {
    const cliInterval = setInterval(() => {
      if (clients < 7) {
        setClients(clients + 1);
      }
    }, 80);

    return () => {
      clearInterval(cliInterval);
    };
  }, [clients]);

  return (
    <>
      <section>
        <div className="container-fluid">
          <div className="container homeSection">
            <div className="row">
              <div className="text-center col-lg-6 col-sm-12">
                
                  <h1>
                    <span className="display-5">Meet</span>{" "}
                    <span className="fw-bold ">Babar Binyamin</span>
                  </h1>
                  <h2>React Frontend Engineer</h2>
                  <p className="homePara fs-5">
                    I’m a passionate web developer  crafting
                    high-performance, responsive websites with clean,
                    efficient code.
                    Let’s build something amazing together!
                  </p>
                

                <div className="row ">
                  <div className="text-center col-md-6 col-12 mb-2">
                    <Link
                      to="/projects"
                      className="btn heroBtn1 rounded-pill me-1 w-100 w-md-auto"
                    >
                      View My Work
                    </Link>
                    
                  </div>
                  <div className="text-center col-md-6 col-12">
                    <Link
                      to="/contact"
                      className="btn heroBtn2 rounded-pill border border-2 w-100 w-md-auto"
                    >
                      Let's Connect
                    </Link>
                  </div>
                </div>

                <div className="row numberSection d-flex justify-content-between mt-4">
                  <div className="text-center col-12 col-sm-4">
                    <h2>{experience}+</h2>
                    <p>Years Experience</p>
                  </div>
                  <div className="text-center col-12 col-sm-4">
                    <h2>{projects}+</h2>
                    <p>Projects Completed</p>
                  </div>
                  <div className="text-center col-12 col-sm-4">
                    <h2>{clients}+</h2>
                    <p>Happy Clients</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-sm-12">
                <img src={hero} alt="Hero-Img" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
