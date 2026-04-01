// 📁 components/ProjectCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.css"; // optional child styles

function ProjectCard({ image, title, description, link, liveDemo, tag }) {
  return (
    <div className="col-lg-6">
      <div className="card h-100">
        {/* Card Image */}
        <img src={image} className="card-img-top" alt={title} />

        <div className="card-body p-4">
          <span className="fs-5">{tag}</span>
          <h4 className="card-title">{title}</h4>
          <p className="card-text fs-5">{description}</p>

          {/* Internal Link (uses react-router-dom) */}
          <Link to={link} className="btn projectBtn rounded-pill me-2 mb-2">
            View Details
          </Link>

          {/* External Link (opens live website) */}
          <a
            href={liveDemo}
            className="btn projectBtn2 rounded-pill border border-2 mb-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
