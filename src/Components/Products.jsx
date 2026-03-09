import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image5 from "../assets/images/p1.jpg";
import image6 from "../assets/images/p2.jpg";
import image7 from "../assets/images/p3.jpg";
import image8 from "../assets/images/p4.jpg";
import image9 from "../assets/images/p5.jpg";
import image10 from "../assets/images/p6.jpg";
import image11 from "../assets/images/p7.jpg";
import image12 from "../assets/images/p8.jpg";
import image14 from "../assets/images/p9.jpg";
import image15 from "../assets/images/p10.jpg";
import image16 from "../assets/images/p11.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

 
  return (
    <>
   
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(14, 78%, 48%)' }}
      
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

      
<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">📷 Camera Models</h2>

<div class="row g-4">


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image5} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Canon EOS 1500D</h5>
<p class="text-muted small">24.1MP DSLR Camera with WiFi</p>
<p class="price">₹38,999</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image6} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Nikon D5600</h5>
<p class="text-muted small">24MP DSLR with Touch Screen</p>
<p class="price">₹52,499</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image7} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Sony Alpha A6400</h5>
<p class="text-muted small">Mirrorless 24.2MP Camera</p>
<p class="price">₹74,990</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image8} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Fujifilm X-T30</h5>
<p class="text-muted small">26MP Mirrorless Camera</p>
<p class="price">₹89,999</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image9} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Panasonic Lumix G7</h5>
<p class="text-muted small">4K Mirrorless Camera</p>
<p class="price">₹48,999</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image10} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">GoPro HERO 12</h5>
<p class="text-muted small">5.3K Waterproof Action Camera</p>
<p class="price">₹45,000</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image11} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Sony ZV-E10</h5>
<p class="text-muted small">Vlogging Mirrorless Camera</p>
<p class="price">₹69,990</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card product-card h-100 shadow-sm">
<img src={image12} class="card-img-top" alt="camera"/>
<div class="card-body text-center">
<h5 class="card-title">Canon PowerShot G7X</h5>
<p class="text-muted small">Compact Vlogging Camera</p>
<p class="price">₹63,500</p>
<button class="btn btn-primary w-100">Add to Cart</button>
</div>
</div>
</div>

</div>
</div>
</section>

<section class="py-5 bg-light">
<div class="container">


<div class="text-center mb-5">
<h2 class="fw-bold">Top Rated Cameras</h2>
<p class="text-muted">Explore the best rated cameras loved by photographers.</p>
</div>


<div class="row g-4">


<div class="col-md-4">
<div class="card border-0 shadow-sm">
<img src={image14} class="card-img-top rounded" alt="Camera"/>
<div class="card-body text-center">
<h5 class="fw-bold">Canon EOS R5</h5>
<p class="text-muted">45MP Full Frame | 8K Video</p>
<span class="text-warning">★★★★★</span>
</div>
</div>
</div>


<div class="col-md-4">
<div class="card border-0 shadow-sm">
<img src={image15} class="card-img-top rounded" alt="Camera"/>
<div class="card-body text-center">
<h5 class="fw-bold">Sony Alpha A7 IV</h5>
<p class="text-muted">33MP Mirrorless | 4K Video</p>
<span class="text-warning">★★★★★</span>
</div>
</div>
</div>

<div class="col-md-4">
<div class="card border-0 shadow-sm">
<img src={image16} class="card-img-top rounded" alt="Camera"/>
<div class="card-body text-center">
<h5 class="fw-bold">Nikon Z6 II</h5>
<p class="text-muted">24.5MP Full Frame | Fast AF</p>
<span class="text-warning">★★★★★</span>
</div>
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

export default product;