import React from "react";
import adautomaters1 from "../assets/images/adautomaters1.png";
import adautomaters2 from "../assets/images/adautomaters2.png";
import adautomaters3 from "../assets/images/adautomaters3.png";
import adautomaters4 from "../assets/images/adautomaters4.png";
import adautomaters5 from "../assets/images/adautomaters5.png";

function AdAutomaters() {
  return (
    <div className="container-fluid">
      <div className="container">
 <div className="row">
          <div className="col-12 text-center py-5 w-75 mx-auto">
            <h2>AdAutomaters – Driving Amazon Success</h2>
            <p>
              AdAutomaters specializes in helping Amazon brands grow through PPC
              management, creative content, and performance-driven strategies.
            </p>
            <p>
              Below are key highlights that showcase the services and impact
              delivered to clients.
            </p>
          </div>
        </div>



     

        {/* first image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
           <h2>Smart and Engaging <br />Homepage</h2>
<p>
  The homepage is designed with a modern look, clear navigation, and bold
  visuals that instantly showcase AdAutomaters’ expertise.
</p>

          </div>

          <div className="col-md-6 border-start p-5">
            <img src={adautomaters1} alt="adautomaters" className="img-fluid" />
          </div>
        </div>

        {/* Second image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <img src={adautomaters2} alt="adautomaters" className="img-fluid" />
          </div>

          <div className="col-md-6 border-start p-5">
            <h2>Not Average Amazon <br />Agency</h2>

<p>
  The section is designed with a clean, professional layout that adapts
  seamlessly across devices, ensuring smooth navigation and a modern user
  experience.
</p>
<p>
  With over 3+ years of experience and 50+ successful brand partnerships,
  AdAutomaters stands out as a trusted Amazon advertising agency.
</p>

          </div>
        </div>

        {/* Third image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <h2>Scaling Amazon Brands with <br />Proven Services</h2>
<p>
  Developed with a professional, responsive design, this section provides a
  polished and user-friendly experience that highlights key services clearly.
</p>
<p>
  We specialize in profitable strategies such as Sponsored Brands, Sponsored
  Products, and Sponsored Display to maximize sales growth.
</p>


          </div>

          <div className="col-md-6 border-start p-5">
            <img src={adautomaters3} alt="adautomaters3" className="img-fluid" />
          </div>
        </div>

        {/* Fourth image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <img src={adautomaters4} alt="adautomaters" className="img-fluid" />
          </div>

          <div className="col-md-6 border-start p-5">
            <h3>High-Performance <br /> PPC Campaigns</h3>
<p>
  Data-driven PPC strategies that focus on boosting visibility, reducing ad
  costs, and increasing conversions for Amazon sellers.
</p>

          </div>
        </div>

        {/* Fifth image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <h2>Case Studies That <br />Inspire Success</h2>
<p>
  The layout is designed for clarity and responsiveness, ensuring a smooth
  viewing experience that reflects professionalism and attention to detail.
</p>
<p>
  Our case studies showcase real-world results, demonstrating how we helped
  Amazon brands achieve measurable growth.
</p>

          </div>

          <div className="col-md-6 border-start p-5">
            <img src={adautomaters5} alt="adautomaters" className="img-fluid" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdAutomaters;
