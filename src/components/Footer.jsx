import React from 'react';
import { FaFacebook, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import './Footer.css'

function Footer() {
  return (
    <>
    
    <div className="container-fluid footerSection">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center py-5">
            <p>© Copyright <strong>Portfolio</strong> All Rights Reserved</p>
            <div className="py-3 text-center">
  <a
    href="https://www.facebook.com/babarbinyamin/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaFacebook className="footericons mx-3 p-2 rounded-circle" />
  </a>

  <a
    href="https://www.linkedin.com/in/babarbinyamin/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin className="footericons mx-3 p-2 rounded-circle" />
  </a>

  <a
    href="https://github.com/Babar-Developer-2001"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub className="footericons mx-3 p-2 rounded-circle" />
  </a>

  <a
    href="https://wa.me/+923097313526"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaWhatsapp className="footericons mx-3 p-2 rounded-circle" />
  </a>
</div>

            <p>Designed and Developed by <strong className='designer-name'>Babar Binyamin</strong></p>
          </div>
        </div>
      </div>
    </div>
    
    
    </>
  )
}

export default Footer