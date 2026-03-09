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
        style={{ backgroundColor: 'hsl(14, 78%, 48%)'}}
      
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
      
              <li className="nav-item mx-2  mb-2 px-2">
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
  

<section className="py-5 mt-2 mb-2" style={{ backgroundColor: "#6a9fd4" }}>

<div className="container d-flex justify-content-center align-items-center vh-100">

<div className="card shadow-lg border-0 p-4" style={{ maxWidth: "420px", width: "100%", borderRadius: "15px" }}>

<div className="text-center mb-4">

<h2 className="fw-bold text-primary">
<i className="bi bi-camera me-2"></i> LENSIFY
</h2>

<p className="text-muted">Create your account to start exploring cameras and lenses</p>

</div>

<form>

<div className="mb-3">
<label className="form-label">Full Name</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-person"></i>
</span>

<input type="text" className="form-control" placeholder="Enter your name"/>
</div>
</div>


<div className="mb-3">
<label className="form-label">Email Address</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-envelope"></i>
</span>

<input type="email" className="form-control" placeholder="Enter your email"/>
</div>
</div>


<div className="mb-3">
<label className="form-label">Password</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-lock"></i>
</span>

<input type="password" className="form-control" placeholder="Create password"/>
</div>
</div>


<div className="mb-3">
<label className="form-label">Confirm Password</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-shield-check"></i>
</span>

<input type="password" className="form-control" placeholder="Confirm password"/>
</div>
</div>


<button className="btn btn-primary w-100 mb-3 fw-bold">
<i className="bi bi-person-plus me-2"></i> Sign Up
</button>


<div className="text-center mb-3">

<p className="text-muted">or sign up with</p>

<div className="d-flex justify-content-center gap-3 fs-4">

<a href="#" className="text-danger">
<i className="bi bi-google"></i>
</a>

<a href="#" className="text-primary">
<i className="bi bi-facebook"></i>
</a>

<a href="#" className="text-dark">
<i className="bi bi-github"></i>
</a>

</div>

</div>


<div className="text-center">

<p className="small">
Already have an account?
<a href="#" className="text-decoration-none fw-bold"> Login</a>
</p>

</div>

</form>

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