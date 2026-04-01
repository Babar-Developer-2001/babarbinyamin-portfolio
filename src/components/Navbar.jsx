import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import logoIcon from "../assets/images/logoIcon.png";
import { FaFacebook, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

function Navbar() {
  return (
    <>
      <section>
        <div className="container-fluid fixed-top bg-white">
          <div className="container  mt-4 shadow bg-white rounded-pill mb-3">
            <div className="row ">
              <div className="col-12 ">
                <nav className="navbar navbar-expand-lg d-flex justify-content-between align-items-center">
                  <div className="leftNav d-flex align-items-center">
                    <Link className="navbar-brand" to="/home">
                      <img
                        src={logoIcon}
                        alt="logo"
                        height={40}
                        width={40}
                        className="me-2"
                      />
                      <p className="logoPara d-inline ">Babar Binyamin</p>
                    </Link>
                    <button
                      className="navbar-toggler"
                      type="button"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#mobileMenu"
                      aria-controls="navbarMobileViewContent"
                      aria-expanded="false"
                      aria-label="Toggle navigation"
                    >
                      <span className="navbar-toggler-icon"></span>
                    </button>
                  </div>

                  <div className="collapse navbar-collapse justify-content-center">
                    <ul className="navbar-nav ">
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/home">
                          Home
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/about">
                          About
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/resume">
                          Resume
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/skills">
                          Skills
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/projects">
                          Projects
                        </Link>
                      </li>
                      <li className="nav-item dropdown pe-2">
                        <Link
                          className="nav-link dropdown-toggle"
                          to="#"
                          id="navbarDropdown"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          More
                        </Link>
                        <ul
                          className="dropdown-menu"
                          aria-labelledby="navbarDropdown"
                        >
                          <li>
                            <Link className="dropdown-item" to="/services">
                              Services
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/testimonials">
                              Testimonials
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/faq">
                              FAQ
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/contact">
                          Contact
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="socialLinks d-flex justify-content-end">
                    <a
                      href="https://www.facebook.com/babarbinyamin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaFacebook className="icons" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/babarbinyamin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaLinkedin className="icons" />
                    </a>

                    <a
                      href="https://github.com/Babar-Developer-2001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaGithub className="icons" />
                    </a>

                    <a
                      href="https://wa.me/+923097313526"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaWhatsapp className="icons" />
                    </a>
                  </div>
                </nav>

                <div
                  class="offcanvas offcanvas-start"
                  tabindex="-1"
                  id="mobileMenu"
                  aria-labelledby="offcanvasExampleLabel"
                >
                  <div class="offcanvas-header">
                    <h5 class="offcanvas-title" id="offcanvasExampleLabel">
                      <img
                        src={logoIcon}
                        alt="logo"
                        height={50}
                        width={50}
                        className="me-2"
                      />
                      <p className="logoPara d-inline ">Babar Binyamin</p>
                    </h5>
                    <button
                      type="button"
                      class="btn-close text-reset"
                      data-bs-dismiss="offcanvas"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="offcanvas-body">
                    <ul className="navbar-nav ">
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/home" data-bs-dismiss="offcanvas">
                          Home
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/about">
                          About
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/resume">
                          Resume
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/skills">
                          Skills
                        </Link>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/projects">
                          Projects
                        </Link>
                      </li>
                      <li className="nav-item dropdown pe-2">
                        <Link
                          className="nav-link dropdown-toggle"
                          to="#"
                          id="navbarDropdown"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          More
                        </Link>
                        <ul
                          className="dropdown-menu"
                          aria-labelledby="navbarDropdown"
                        >
                          <li>
                            <Link className="dropdown-item" to="/services">
                              Services
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/testimonials">
                              Testimonials
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/faq">
                              FAQ
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="nav-item pe-2">
                        <Link className="nav-link" to="/contact">
                          Contact Us
                        </Link>
                      </li>
                    </ul>

                    <a
                      href="https://www.facebook.com/babarbinyamin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaFacebook className="icons" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/babarbinyamin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaLinkedin className="icons" />
                    </a>

                    <a
                      href="https://github.com/Babar-Developer-2001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaGithub className="icons" />
                    </a>

                    <a
                      href="https://wa.me/+923097313526"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="me-2"
                    >
                      <FaWhatsapp className="icons" />
                    </a>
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

export default Navbar;
