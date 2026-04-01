import React from "react";
import "./Service.css";
import services1 from "../assets/images/services1.png";
import services2 from "../assets/images/services2.jpg";
import services3 from "../assets/images/services3.jpg";
import services4 from "../assets/images/services4.jpg";
import { Link } from "react-router-dom";



function Service() {
  return (
    <>
      <div className="container-fluid bg-light mt-4 mb-5">
        <div className="container py-5">
          <div className="row text-center">
            <div className="col-12">
              <h2 className="serviceHeading fw-bold display-5 display-md-6">Service</h2>
              <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
                I offer a range of services to help you achieve your goals.
                Here's what I can do for you to bring <br />
                your ideas to life.
              </p>
            </div>
          </div>
          <div className="row mt-5">
            <div className=" col-lg-4 col-12 d-flex flex-column justify-content-center align-items-start">
              <h3 className="pb-2 fs-2 fs-sm-3 fw-bold display-5 display-md-6">
                Let’s Build 
                Together, Delivering 
                Quality Web Solutions That Inspire
              </h3>
              <p className="text-muted pb-2 fs-5 fs-sm-6">
                We focus on delivering modern, responsive, and high-quality web solutions tailored to your needs, ensuring performance, creativity, and long-term value.
              </p>
              
                  <Link to='/projects' className="btn serviceBtn rounded-pill mb-5">View My Work</Link>
   
        </div>
            <div className="col-lg-8 col-12">
              <div className="row g-4">
                <div className="col-md-6 col-12">
                  <div className=" border rounded-3 shadow-sm h-100">
                    <img
                      src={services1}
                      alt="Web Development"
                      className="img-fluid cardsImg rounded-top-3"
                    />
                    <h4 className="ps-3 mt-3">Web Development</h4>
                    <p className="ps-3 fs-5 fs-sm-6 fs-md-6">Crafting modern, responsive, and feature-rich websites tailored to your business needs.</p>
                  </div>
                </div>

                <div className="col-md-6 col-12">
                  <div className=" border rounded-3 shadow-sm h-100">
                    <img
                      src={services2}
                      alt="Web Development"
                      className="img-fluid cardsImg rounded-top-3"
                    />
                    <h4 className="ps-3 mt-3">Responsive Design</h4>
<p className="ps-3 fs-5 fs-sm-6 fs-md-6">
  Sites that look perfect on all devices, ensuring smooth layouts, consistent design, and flawless usability.
</p>                  </div>
                </div>


                <div className="col-md-6 col-12">
                  <div className=" border rounded-3 shadow-sm h-100">
                    <img
                      src={services3}
                      alt="Web Development"
                      className="img-fluid cardsImg rounded-top-3"
                    />
                    <h4 className="ps-3 mt-3">Web Hoisting</h4>
                    <p className="ps-3 fs-5 fs-sm-6 fs-md-6">Reliable, fast, and secure web hosting for your website.</p>
                  </div>
                </div>


                <div className="col-md-6 col-12">
                  <div className=" border rounded-3 shadow-sm h-100">
                    <img
                      src={services4}
                      alt="Web Development"
                      className="img-fluid cardsImg rounded-top-3"
                    />
                    <h4 className="ps-3 mt-3">Web Optimization</h4>
                    <p className="ps-3 fs-5 fs-sm-6 fs-md-6">Fast, smooth, and performance-boosted sites.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}

export default Service;
