import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">Model camers</Link>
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



<section class="py-5 mt-4" style={{ background: "#3f67b8" }}>
<div class="container">

<h2 class="text-center fw-bold mb-5">Contact Digital Lens Shop</h2>

<div class="row g-4">


<div class="col-md-5">

<div class="p-4 bg-white shadow rounded contact-box mb-4">

<h4 class="fw-bold mb-3">Get In Touch</h4>

<p class="text-muted">
Need help choosing the right camera or lens? Contact our friendly team for expert advice, product support,
 and the latest photography gear. We are here to make your photography experience better.
</p>

<p><strong>📍 Address:</strong> Camera Street, Photo City</p>
<p><strong>📞 Phone:</strong> +91 98765 43210</p>
<p><strong>📧 Email:</strong> support@digitallensshop.com</p>
<p><strong>⏰ Hours:</strong> Mon – Sat : 9AM – 7PM</p>


</div>
</div>

<div class="col-md-7">

<div class="p-4 bg-white shadow rounded">

<h4 class="fw-bold mb-3">Send Message</h4>

<form>

<div class="row g-3">

<div class="col-md-6">
<input type="text" class="form-control" placeholder="Your Name"/>
</div>

<div class="col-md-6">
<input type="email" class="form-control" placeholder="Email Address"/>
</div>

<div class="col-12 md-6">
<input type="text" class="form-control" placeholder="Subject"/>
</div>

<div class="col-12 md-6">
<textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
</div>

<div class="col-12 md-6">
<button class="btn btn-primary w-100">Send Message</button>
</div>

</div>

</form>

</div>

</div>

</div>

</div>
</section>



<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">Why Choose Our Camera Shop</h2>

<div class="row text-center g-4">

<div class="col-md-3 col-6">
<div class="p-4 bg-white shadow rounded choose-box">
<h1>📸</h1>
<h6 class="fw-bold mt-3">Latest Cameras</h6>
<p class="small text-muted">
Explore the newest cameras and lenses from top brands.
</p>
</div>
</div>

<div class="col-md-3 col-6">
<div class="p-4 bg-white shadow rounded choose-box">
<h1>💰</h1>
<h6 class="fw-bold mt-3">Best Price</h6>
<p class="small text-muted">
Affordable pricing with great deals for photographers.
</p>
</div>
</div>

<div class="col-md-3 col-6">
<div class="p-4 bg-white shadow rounded choose-box">
<h1>🚚</h1>
<h6 class="fw-bold mt-3">Fast Delivery</h6>
<p class="small text-muted">
Quick and safe delivery of your photography gear.
</p>
</div>
</div>

<div class="col-md-3 col-6">
<div class="p-4 bg-white shadow rounded choose-box">
<h1>⭐</h1>
<h6 class="fw-bold mt-3">Trusted Quality</h6>
<p class="small text-muted">
Genuine products trusted by professionals worldwide.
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

export default Contact;