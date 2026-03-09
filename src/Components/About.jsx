import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image13 from "../assets/images/img4.jpg";
import image17 from "../assets/images/img5.jpg";
function About() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(14, 78%, 48%)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
            
LENSIFY

           
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                      <ul className="navbar-nav align-items-lg-center">
                        <li className="nav-item mx-2">
                          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                        </li>
                     <li className="nav-item mx-2">
                          <Link to="/Products" className="nav-link text-black d-flex align-items-center">Model cameras</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/Book" className="nav-link text-black d-flex align-items-center">Accessories</Link>
                        </li>
                        
                         <li className="nav-item mx-2">
                          <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                        </li>
                
      
              <li className="nav-item mx-2 mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              </li>
    
      
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<section class="py-5 text-white mt-3" style={{ backgroundColor: "#030007ee" }}>
  <div class="container">

    <h2 class="fw-bold mb-3">
      Capture Perfection with Premium Camera Lenses
    </h2>

    <p className="fw-bold lead text-white">
      Explore our collection of high-quality camera lenses designed to deliver exceptional clarity,
      precision focus, and outstanding performance.
    </p>

  </div>
</section>
      <section class="py-5 bg-light">
<div class="container">

<div class="row align-items-center text-center">


<div class="col-md-4 mb-4 mb-md-0">
<img src={image17} class="img-fluid rounded shadow side-img" alt="Camera Lens"/>
</div>


<div class="col-md-4">

<h2 class="fw-bold mb-3">Premium Camera Lenses</h2>

<p class="text-muted">
Our Premium Camera Lenses combine advanced optical technology with durable design to ensure exceptional image quality. From wide-angle
 to telephoto lenses, our collection supports different photography styles and professional shooting needs.
</p>
<p class="text-muted">Discover our range of Premium Camera Lenses built for performance and creativity. Whether you are shooting landscapes, portraits, wildlife, or videos, our lenses provide outstanding clarity, smooth zoom control, and excellent low-light performance.
   Each lens is crafted to enhance your photography experience and bring your vision to life..</p>

<p class="text-muted">At Digital Lens Shop, we provide a wide selection of high-performance camera lenses designed for professionals and hobby photographers. 
  Our lenses are crafted for reliability, precision, and excellent optical performance.</p>
<button class="btn btn-primary mt-2">Explore Lenses</button>
</div>


<div class="col-md-4 mt-4 mt-md-0">
<img src={image13} class="img-fluid rounded shadow side-img" alt="Camera Lens"/>
</div>

</div>

</div>
</section>
<section class="py-5 bg-secondary mb-5">
<div class="container">

<div class="row text-center g-4">

<div class="col-md-4">
<div class="p-4 shadow-sm bg-white rounded box-hover">
<h3 class="fw-bold text-primary">Our Mission</h3>
<p class="text-muted">
Our mission is to provide photographers with high-quality camera lenses 
that deliver exceptional clarity, precision, and performance. We aim to 
support creativity by offering reliable equipment for every photography journey.
</p>
</div>
</div>


<div class="col-md-4">
<div class="p-4 shadow-sm bg-white rounded box-hover">
<h3 class="fw-bold text-success">Our Vision</h3>
<p class="text-muted">
Our vision is to become a trusted destination for camera enthusiasts and 
professionals worldwide. We strive to inspire creativity through advanced 
optical technology and innovative photography solutions.
</p>
</div>
</div>


<div class="col-md-4">
<div class="p-4 shadow-sm bg-white rounded box-hover">
<h3 class="fw-bold text-danger">Our Story</h3>
<p class="text-muted">
Digital Lens Shop started with a passion for photography and a commitment 
to quality. From beginner photographers to professionals, we continue to 
provide the best camera lenses that help capture unforgettable moments.
</p>
</div>
</div>

</div>

</div>
</section>




<footer class="pt-5 pb-4 text-white" style={{ backgroundColor: "#030f0e" }}>


<div class="container">

<div class="row g-4">


<div class="col-md-3">
<h4 class="fw-bold text-danger">
<i class="bi bi-camera me-2"></i> LENSIFY
</h4>

<p class="small text-white">
Lensify is your trusted destination for high-quality cameras, lenses,
and photography accessories. Capture every moment with the perfect gear.
</p>
</div>



<div class="col-md-3">
<h5 class="fw-bold text-danger">Camera Categories</h5>

<p><i class="bi bi-camera-fill me-2 text-warning"></i> DSLR Cameras</p>

<p><i class="bi bi-camera-video-fill me-2 text-warning"></i> Mirrorless Cameras</p>

<p><i class="bi bi-circle-square me-2 text-warning"></i> Camera Lenses</p>

<p><i class="bi bi-battery-charging me-2 text-warning"></i> Batteries & Chargers</p>

<p><i class="bi bi-bag-check-fill me-2 text-warning"></i> Camera Bags</p>

</div>



<div class="col-md-3">

<h5 class="fw-bold text-danger ">Customer Support</h5>

<p><i class="bi bi-headset me-2"></i> Help Center</p>

<p><i class="bi bi-truck me-2"></i> Order Tracking</p>

<p><i class="bi bi-arrow-repeat me-2"></i> Return Policy</p>

<p><i class="bi bi-box-seam me-2"></i> Shipping Info</p>

</div>


<div class="col-md-3">

<h5 class="fw-bold text-danger">Contact Us</h5>

<p class="small">
<i class="bi bi-geo-alt me-2"></i> Photo Street, Chennai
</p>

<p class="small">
<i class="bi bi-telephone me-2"></i> +91 98765 43210
</p>

<p class="small">
<i class="bi bi-envelope me-2"></i> support@lensify.com
</p>

<div class="mt-3 fs-5">

<a href="#" class="text-light me-3">
<i class="bi bi-facebook"></i>
</a>

<a href="#" class="text-light me-3">
<i class="bi bi-instagram"></i>
</a>

<a href="#" class="text-light me-3">
<i class="bi bi-twitter-x"></i>
</a>

<a href="#" class="text-light">
<i class="bi bi-youtube"></i>
</a>

</div>

</div>

</div>

<hr class="mt-4"/>

<div class="text-center small">

<p class="mb-0">
© 2026 <strong>LENSIFY</strong>. All Rights Reserved.
</p>

</div>

</div>

</footer>

       </>
  );
}

export default About;