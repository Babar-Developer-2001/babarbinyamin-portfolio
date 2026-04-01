import React from "react";
import captens1 from "../assets/images/captens1.png";
import captens2 from "../assets/images/captens2.png";
import captens3 from "../assets/images/captens3.png";
import captens4 from "../assets/images/captens4.png";
import captens5 from "../assets/images/captens5.png";
import captens6 from "../assets/images/captens6.png";
import captens7 from "../assets/images/captens7.png";
import { Link } from "react-router-dom";

function Captens() {
  return (
    <div className="container-fluid">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center py-5 w-75 mx-auto">
            <h2>Captens</h2>
            <p>
              Captens is a professional Amazon marketing agency that helps
              brands grow by offering result-driven services such as product
              listings, SEO-optimized copywriting, and PPC campaign management.
              This project highlights my ability to design a clean,
              user-friendly website that communicates professionalism and trust
              while showcasing Captens’ expertise in e-commerce growth
              strategies
            </p>
          </div>
        </div>

        {/* first image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <h2>
              Captens Homepage – A Modern, Responsive, and User-Friendly Design
            </h2>
            <p>
              The homepage is designed with a clean layout, bold branding, and
              simple navigation, making it easy for users to understand Captens’
              core services at a glance.
            </p>

            <p>
              Fully responsive, it adapts to desktop, tablet, and mobile,
              ensuring a smooth and professional user experience across all
              devices.
            </p>
          </div>

          <div className="col-md-6 border-start p-5">
            <img src={captens1} alt="captens homepage" className="img-fluid" />
          </div>
        </div>

        {/* Second image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <img src={captens2} alt="captens" className="img-fluid" />
          </div>

          <div className="col-md-6 border-start p-5">
            <h2>PPC Management That Delivers Results</h2>

<p>
  Our PPC campaigns are designed with clear strategies and strong targeting,
  helping businesses reach the right audience with ease.
</p>

<p>
  Fully optimized for performance, they adapt across platforms to ensure
  consistent growth and measurable results.
</p>

          </div>
        </div>

        {/* Third image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <h2>Our Past Projects</h2>

<p>
  Showcasing proven strategies, our projects reflect how Captens helps brands
  stand out in the competitive Amazon marketplace.
</p>

<p>
  Each case highlights measurable success and demonstrates the value we bring
  to our clients.
</p>

          </div>

          <div className="col-md-6 border-start p-5">
            <img src={captens3} alt="captens" className="img-fluid" />
          </div>
        </div>



        {/* Fourth image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <img src={captens4} alt="captens" className="img-fluid" />
          </div>

          <div className="col-md-6 border-start p-5">
           <h2>Learn from the Value We Create</h2>

<p>
We help Amazon brands achieve better results with expert digital marketing, PPC, creative services, and customer experience.  
</p>

<p>
From sales growth to compelling copywriting and targeted ads, we deliver strategies that work.  
</p>

          </div>
        </div>

 {/* Fifth image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <h2>Hear What Our Loyal Customers Say</h2>

<p>
Our clients trust us to boost their Amazon brand with expert marketing, PPC, and creative services.  
</p>

<p>
Their success stories reflect the real impact of our proven strategies.  
</p>

          </div>

          <div className="col-md-6 border-start p-5">
            <img src={captens5} alt="captens" className="img-fluid" />
          </div>
        </div>

 {/* Sixth image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
            <img src={captens6} alt="captens" className="img-fluid" />
          </div>

          <div className="col-md-6 border-start p-5">
           <h2>Our Portfolio</h2>  
<p>
Explore our portfolio showcasing diverse projects across Amazon sales, PPC campaigns, and creative branding.  
</p>  
<p>
Each project reflects our commitment to driving results and delivering value to our clients.  
</p>

          </div>
        </div>


 {/* Seventh image section */}
        <div className="row border-top">
          <div className="col-md-6 p-5">
           <h2>Contact Us</h2>  

<p>
  Simple and easy for visitors 
  to connect with Captens.
</p>

<p>
  Whether you have questions, ideas, or just want to say hello, feel free 
  to reach out anytime. I’d be happy to hear from you.
</p>


          </div>

          <div className="col-md-6 border-start p-5">
            <img src={captens7} alt="captens" className="img-fluid" />
          </div>
        </div>



      </div>

      <div className="row py-4">
              <Link to="/projects" className="btn btn-secondary d-block">⬅ Back to Projects</Link>

      </div>
    </div>
  );
}

export default Captens;
