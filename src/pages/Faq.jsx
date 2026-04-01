import React from "react";
import "./Faq.css";

function Faq() {
  return (
    <>
      <div className="container-fluid faqSection mt-4 mb-5">
        <div className="container py-5">
          <div className="row">
            <div className="col-12 py-4">
              <div className="text-center">
                <h2 className="faqHeading fw-bold display-6 display-md-6">Frequently Asked Questions</h2>
                <p className="fs-5 fs-sm-6 fs-md-6 mt-3">
                  Welcome to our FAQ section! Here you'll find answers to some
                  of the most common questions. If <br /> you don't find what you're
                  looking for, feel free to reach out to us directly, and we'll
                  be happy to <br />assist you.
                </p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center mt-4">
            <div className="col-lg-9 col-12">
              <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className="accordion-button fs-5"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      What services do you offer?
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      We offer a wide range of professional services tailored to
                      meet your individual and business needs. These include,
                      but are not limited to, website development, graphic
                      design, branding solutions, digital marketing, SEO
                      optimization, social media management, and content
                      creation. Our goal is to provide end-to-end digital
                      solutions that help your business grow and stand out in
                      today’s competitive market.{" "}
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className="accordion-button collapsed fs-5"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      How can I get started with your services?
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                          Getting started is simple and hassle-free. You can begin by contacting us through our website's
                  contact form, sending us an email, or calling our customer service line. Once we receive your inquiry,
                  our team will connect with you to understand your goals, suggest the best solutions, and guide you
                  through the onboarding process. From initial consultation to project launch, we ensure a smooth and
                  transparent journey.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button
                      className="accordion-button collapsed fs-5"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                     What are your payment options and billing process?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      We offer flexible and secure payment options to make the process convenient for our clients. Payments
                  can be made via credit/debit cards, PayPal, bank transfers, or other digital payment platforms.
                  Depending on the nature of the project, we may require an upfront deposit, with the remaining balance
                  due upon project completion or according to the agreed milestones. Invoices are sent digitally with a
                  clear breakdown of services and charges.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFour">
                    <button
                      className="accordion-button collapsed fs-5"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseFour"
                      aria-expanded="false"
                      aria-controls="collapseFour"
                    >
                     Do you provide ongoing customer support?
                    </button>
                  </h2>
                  <div
                    id="collapseFour"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingFour"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                       Absolutely! We pride ourselves on offering reliable and responsive customer support before, during,
                  and after your project. Our support team is available through email, phone, and live chat to address
                  your questions, provide updates, and offer technical assistance. Whether you need help troubleshooting
                  a feature, updating content, or scaling your project, we’re always just a message away.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFive">
                    <button
                      className="accordion-button collapsed fs-5"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseFive"
                      aria-expanded="false"
                      aria-controls="collapseFive"
                    >
                       How long does it take to complete a project?
                    </button>
                  </h2>
                  <div
                    id="collapseFive"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingFive"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                The timeline for project completion depends on its size, complexity, and specific requirements.
                  Smaller tasks or basic websites may take a few days to a couple of weeks, while larger projects such
                  as custom web applications or complete branding packages may require several weeks. Once we understand
                  your needs, we’ll provide you with a detailed timeline and keep you informed throughout each stage of
                  the process.
                    </div>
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

export default Faq;
