import React from "react";
import "./Project.css";
import ProjectCard from "../components/ProjectCard"; // import child
import captens1 from "../assets/images/captens1.png";
import adautomaters1 from "../assets/images/adautomaters1.png";
function Projects() {
  return (
    <>
      <div className="container-fluid py-5 my-4">
        <div className="container">
          <div className="row">
            <div className="text-center">
              <h2 className="projectHeading fw-bold display-5 display-md-6">Projects</h2>
              <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
                Here are some of the projects I have worked on, showcasing my
                skills in web development. <br /> Each project reflects my focus
                on clean code, responsive design, <br /> and user-friendly
                experiences.
              </p>
            </div>
          </div>

          {/* PROJECTS CARDS HERE */}

          {/* CARD 1 HERE */}
          <div className="row g-4 mt-5">
         <ProjectCard 
         image={adautomaters1}
            tag="AdAutomaters"
            title="Amazon Sales, Copywriting and PPC Marketing"
            description="I worked on Amazon advertising automation tools focusing on optimizing PPC campaigns and boosting sales conversions."
            link="/adautomaters"
            liveDemo="https://www.adautomaters.com/"
         />
            {/* CARD 2 HERE */}
             <ProjectCard
            image={captens1}
            tag="Captens"
            title="Amazon Sales, Copywriting and PPC Marketing"
            description="Developed a responsive e-commerce business website for Captens to enhance visibility and engagement."
            link="/captens"
            liveDemo="https://captens.com/"
          />
          </div>


        </div>
      </div>
    
    </>
  );
}

export default Projects;
