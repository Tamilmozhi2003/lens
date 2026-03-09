import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

import image1 from "../assets/images/home.jpg";
import image2 from "../assets/images/img1.jpg";
import image3 from "../assets/images/img2.jpg";
import image4 from "../assets/images/img3.jpg";
import image13 from "../assets/images/img4.jpg";
function Home() {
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
                              <Link to="/Products" className="nav-link text-black d-flex align-items-center">Model Cameras</Link>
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
      <div className="text-white">
  <section
    className="text-center text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

       <div className="col-md-6">
  <h1 className="fw-bold text-white">Capture Every Moment</h1>

 <p className="mb-4 text-white fw-bold">
 Shop the best digital cameras and lenses for stunning photos and videos.
</p>


          <Link to="/products" className="btn btn-warning px-4 py-2 fw-bold">
            Explore 
          </Link>
        </div>

      </div>
    </div>
  </section>
</div>
<section class="py-5">

<div class="container">

<h2 class="text-center section-title mb-5 fade-up">Latest Camera Models</h2>

<div class="row g-4">

<div class="col-md-4">

<div class="card camera-card fade-up">

<img src={image2} alt="Canon EOS R6" />

<div class="card-body text-center">

<h5 class="fw-bold">Canon EOS R6</h5>

<p class="text-muted">Professional Mirrorless Camera</p>

<button class="btn btn-custom">View Details</button>

</div>

</div>
</div>


<div class="col-md-4">

<div class="card camera-card fade-up">

<img src={image3} alt="Sony Alpha A7 IV" />

<div class="card-body text-center">

<h5 class="fw-bold">Sony Alpha A7 IV</h5>

<p class="text-muted">High Performance Camera</p>

<button class="btn btn-custom">View Details</button>

</div>

</div>
</div>


<div class="col-md-4">

<div class="card camera-card fade-up">

<img src={image4} alt="Nikon Z6 II" />

<div class="card-body text-center">

<h5 class="fw-bold">Nikon Z6 II</h5>

<p class="text-muted">Professional Photography</p>

<button class="btn btn-custom">View Details</button>

</div>

</div>
</div>

</div>

</div>

</section>
<section className="py-5 gradient-bg">

<div className="container">

<div className="row text-center g-4">

<div className="col-md-4">
<div className="feature-box">
<h4>🚚 Free Shipping</h4>
<p>Get fast and free delivery on all cameras.</p>
</div>
</div>

<div className="col-md-4">
<div className="feature-box">
<h4>💳 Secure Payment</h4>
<p>100% safe and secure payment system.</p>
</div>
</div>

<div className="col-md-4">
<div className="feature-box">
<h4>⭐ Best Quality</h4>
<p>Premium quality cameras for professionals.</p>
</div>
</div>

<div className="col-md-4">
<div className="feature-box">
<h4>🔄 Easy Returns</h4>
<p>Return your product easily within 7 days.</p>
</div>
</div>

<div className="col-md-4">
<div className="feature-box">
<h4>📞 24/7 Support</h4>
<p>Our team is available anytime for customer help.</p>
</div>
</div>

<div className="col-md-4">
<div className="feature-box">
<h4>🎁 Special Offers</h4>
<p>Get exciting discounts on top camera brands.</p>
</div>
</div>

</div>

</div>

</section>


<section class="py-5 mt-5 mb-5" style={{ background: "#84a7ca" }}>

<div class="container">

<h2 class="text-center fw-bold mb-5">Our Lens Buying Process</h2>

<div class="row text-center g-4">


<div class="col-md-3">
<div class="process-box p-4 bg-white shadow rounded">
<h1 class="text-primary">1</h1>
<h5 class="fw-bold">Browse Lenses</h5>
<p class="text-muted">Explore our wide collection of camera lenses for photography and videography.</p>
</div>
</div>

<div class="col-md-3">
<div class="process-box p-4 bg-white shadow rounded">
<h1 class="text-success">2</h1>
<h5 class="fw-bold">Choose Model</h5>
<p class="text-muted">Select the best lens based on your camera type and photography needs.</p>
</div>
</div>

<div class="col-md-3">
<div class="process-box p-4 bg-white shadow rounded">
<h1 class="text-warning">3</h1>
<h5 class="fw-bold">Secure Payment</h5>
<p class="text-muted">Complete your purchase using our safe and secure payment system.</p>
</div>
</div>


<div class="col-md-3">
<div class="process-box p-4 bg-white shadow rounded">
<h1 class="text-danger">4</h1>
<h5 class="fw-bold">Fast Delivery</h5>
<p class="text-muted">Receive your camera lens quickly with our fast delivery service.</p>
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

export default Home;