import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image18 from "../assets/images/a1.jpg";
import image19 from "../assets/images/c1.jpg";
import image20 from "../assets/images/c2.jpg";
import image21 from "../assets/images/c3.jpg";
import image22 from "../assets/images/c4.jpg";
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
     <div className=" mt-2 mb-2">
  <img src ={image18} className="d-block w-100" alt="bike"/>
</div>

<section class="py-5">
<div class="container">

<h2 class="text-center mb-4">Camera Lens Accessories</h2>

<div class="row g-4">


<div class="col-md-3 col-6">
<div class="card text-center">
<img src={image19} class="card-img-top"/>
<div class="card-body">
<h6>Lens Filter</h6>
<p>₹1200</p>

</div>
</div>
</div>

<div class="col-md-3 col-6">
<div class="card text-center">
<img src={image20} class="card-img-top"/>
<div class="card-body">
<h6>Lens Hood</h6>
<p>₹800</p>

</div>
</div>
</div>


<div class="col-md-3 col-6">
<div class="card text-center">
<img src={image21} class="card-img-top"/>
<div class="card-body">
<h6>Lens Cap</h6>
<p>₹300</p>

</div>
</div>
</div>


<div class="col-md-3 col-6">
<div class="card text-center">
<img src={image22} class="card-img-top"/>
<div class="card-body">
<h6>Cleaning Kit</h6>
<p>₹950</p>

</div>
</div>
</div>

</div>

</div>
</section>
<section class="py-5 mt-5 mb-5 bg-secondary">
  <div class="container">

    <h2 class="text-center fw-bold mb-5">Best Selling Camera Lenses</h2>

    <div class="row g-4">

      
      <div class="col-6 col-md-3">
        <div class="text-center p-4 shadow-sm rounded bg-white lens-box">
          <div class="mb-3 fs-1 text-primary">
            📷
          </div>
          <h6 class="fw-bold">Portrait Lens</h6>
          <p class="small text-muted">
            Perfect for capturing stunning portraits with smooth background blur.
          </p>
        </div>
      </div>

  
      <div class="col-6 col-md-3">
        <div class="text-center p-4 shadow-sm rounded bg-white lens-box">
          <div class="mb-3 fs-1 text-success">
            🔍
          </div>
          <h6 class="fw-bold">Zoom Lens</h6>
          <p class="small text-muted">
            Flexible zoom range for capturing distant subjects clearly.
          </p>
        </div>
      </div>

     
      <div class="col-6 col-md-3">
        <div class="text-center p-4 shadow-sm rounded bg-white lens-box">
          <div class="mb-3 fs-1 text-warning">
            🌄
          </div>
          <h6 class="fw-bold">Wide Angle Lens</h6>
          <p class="small text-muted">
            Ideal for landscapes and large scene photography.
          </p>
        </div>
      </div>

    
      <div class="col-6 col-md-3">
        <div class="text-center p-4 shadow-sm rounded bg-white lens-box">
          <div class="mb-3 fs-1 text-danger">
            🐦
          </div>
          <h6 class="fw-bold">Telephoto Lens</h6>
          <p class="small text-muted">
            Capture wildlife and sports from long distances.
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

export default Home;