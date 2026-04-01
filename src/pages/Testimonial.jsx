import React from "react";
import "./Testimonial.css";
import testimonialImg1 from "../assets/images/testimonial img 1.webp";
import testimonialImg2 from "../assets/images/testimonial img 2.webp";
import testimonialImg3 from "../assets/images/testimonial img 3.webp";


function Testimonial() {
  return (
<> 
<div className="container-fluid mt-4 mb-5 testimonialSection">
      <div className="container py-5">
        <div className="row">
          <div className="col-12 text-center">
            <h2 className="testimonialHeading fw-bold display-5 display-md-6">Testimonials</h2>
            <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
              Trusted by clients for delivering high-quality work, on time, with
              great attention to detail. <br />
              What my clients say about me
            </p>
          </div>
        </div>

        {/* CAROUSEL HERE */}
        <div
          id="carouselExampleControls"
          className="carousel slide mt-5"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {/* carousel-item 1 here */}
            <div className="carousel-item active">
              <div className="row bg-white p-5 rounded-2 shadow-sm">
                <div className="col-lg-8 col-12">
                  <h4>What My Clients Say</h4>
                  <div className="text-muted">
                    <p>
                      Working with this developer was an excellent experience.
                      The project was delivered on time, with great attention to
                      detail and performance.
                    </p>
                    <p>
                      I appreciated the responsiveness and professionalism. The
                      end result exceeded expectations, and I would gladly
                      recommend them to others.
                    </p>
                    <p>
                      I take pride in delivering quality work and building
                      strong client relationships. Here's what some of my
                      clients have shared about their experience working with
                      me.
                    </p>
                  </div>
                  <div className="d-flex mb-3">
                    <img
                      src={testimonialImg1}
                      alt="Jena Karlis"
                      className="img-fluid me-3 rounded-circle"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0">Jena Karlis</h6>
                      <p className="mb-0">Store Owner</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-12">
                  <img
                    src={testimonialImg1}
                    alt="Jena Karlis"
                    className="img-fluid rounded-4"
                  />
                </div>
              </div>
            </div>

            {/* carousel-item 2 here */}
            <div className="carousel-item">
              <div className="row  bg-white p-5 rounded-2 shadow-sm">
                <div className="col-lg-8 col-12">
                  <h4>Outstanding Service</h4>
                  <div className="text-muted">
                    <p>
                      Working with this developer was an excellent experience.
                      The project was delivered on time, with great attention to
                      detail and performance.
                    </p>
                    <p>
                      I appreciated the responsiveness and professionalism. The
                      end result exceeded expectations, and I would gladly
                      recommend them to others.
                    </p>
                    <p>
                      I take pride in delivering quality work and building
                      strong client relationships. Here's what some of my
                      clients have shared about their experience working with
                      me.
                    </p>
                  </div>
                  <div className="d-flex mb-3">
                    <img
                      src={testimonialImg2}
                      alt="John Smith"
                      className="img-fluid me-3 rounded-circle"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0">John Smith</h6>
                      <p className="mb-0">Business Owner</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-12">
                  <img
                    src={testimonialImg2}
                    alt="John Smith"
                    className="img-fluid rounded-4"
                  />
                </div>
              </div>
            </div>

            {/* carousel-item 3 here */}
            <div className="carousel-item">
              <div className="row bg-white p-5 rounded-2 shadow-sm">
                <div className="col-lg-8 col-12">
                  <h4>Professional and Reliable</h4>
                  <div className="text-muted">
                    <p>
                      Working with this developer was an excellent experience.
                      The project was delivered on time, with great attention to
                      detail and performance.
                    </p>
                    <p>
                      I appreciated the responsiveness and professionalism. The
                      end result exceeded expectations, and I would gladly
                      recommend them to others.
                    </p>
                    <p>
                      I take pride in delivering quality work and building
                      strong client relationships. Here's what some of my
                      clients have shared about their experience working with
                      me.
                    </p>
                  </div>
                  <div className="d-flex mb-3">
                    <img
                      src={testimonialImg3}
                      alt="Emily Johnson"
                      className="img-fluid me-3 rounded-circle"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0">Emily Johnson</h6>
                      <p className="mb-0">CEO, Creative Co.</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-12">
                  <img
                    src={testimonialImg3}
                    alt="Emily Johnson"
                    className="img-fluid rounded-4"
                  />
                </div>
              </div>
            </div>
          </div>





          {/* Carousel Control Buttons - Moved outside carousel-inner */}
          <button
            className="carousel-control-prev custom-carousel-btn"
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="prev"
          >
            <span aria-hidden="true" className="fs-3">‹</span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next custom-carousel-btn"
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="next"
          >
            <span aria-hidden="true">›</span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>


</>

    
    
  );
}

export default Testimonial;