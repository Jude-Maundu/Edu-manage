import React from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div>
        {/* Navigation bar --primary color, hide on small screens  and show a humburger, it will show all the navlinks in big screens*/}
  <nav className='navbar navbar-expand-lg navbar-dark'style={{backgroundColor:"var(--primary-color)"}}>
    <div className='container'>
       <Link className="navbar-brand" to="/">
       <i className="fas fa-graduation-cap me-1"></i>
       <span className='text-primary'>EduManage</span>
       </Link>
       {/* Hamburger icon Colapable btn*/}
       <button type='button'
       className='navbar-toggler'
       data-bs-toggle="collapse"
       data-bs-target="#navbarNav"
       >
        <span className='navbar-toggler-icon'></span>
       </button>
        {/* Collapsable content */}
        <div className='collapse navbar-collapse' id="navbarNav">
            {/* Links */}
            <ul className='navbar-nav ms-auto'>
                <li className='nav-item'><a href="#about" className='nav-link'>About</a></li>
                 <li className='nav-item'><a href="#Features" className='nav-link'>Features</a></li>
                    <li className='nav-item'><a href="#Login" className='nav-link'>Login</a></li>
                     <li className='nav-item'><a href="#contact" className='nav-link'>Conatct</a></li>
            </ul>
        </div>
    </div>
  </nav>
  {/* hero section */}
  <section className='hero-section'>
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 mx-auto'>
                <h1 className='display-5 mb-4'>Welcome to EduManage</h1>
                <p className='lead mb-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum perspiciatis quia sit voluptatum dolores incidunt temporibus repellendus non 
                    distinctio eveniet dicta natus qui nobis eaque quibusdam, dolorem odit exercitationem blanditiis.Doloribus doloremque excepturi rem nisi, 
                    voluptatum porro nemo autem dignissimos sapiente impedit at repellendus. 
                    Voluptatum nulla voluptatem facilis dicta, vitae impedit consectetur laudantium sequi inventore, animi sunt ipsa laborum. Distinctio?
                </p>
            {/* 2 buttons get started learn more */}
        {/* get started takes us to the login page */}
        <Link to= "/login" className='btn btn-light btn-lg me-3'>Get Started</Link>
        <Link to= "/about" className='btn btn-outline-light btn-lg'>Learn More</Link>
            </div>
        </div>
    </div>
  </section>
  {/* about section */}
  {/* two parts  text - images col-md-6 col-md-6*/}
  <section id="about" className='py-4'>
    <div className='container'>
        <div className='row align-items-center'>
            <div className='col-md-6 mb4'>
                <h2 className='text-center'>About Us</h2>
                <p className='lead'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                     Aspernatur laudantium ex sunt nulla odit officiis illo
                     voluptatem maxime.
                      Doloremque error totam eos tenetur temporibus impedit ipsa excepturi. Dolorum, repellat cum.
                </p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis repellendus temporibus culpa consectetur tempora est 
                    asperiores cupiditate dolorum error, sunt voluptates at, eius nesciunt, quod dignissimos veniam non? Hic, accusamus?</p>
        {/* Achievments */}
<ul className='list-unstyled'>
    <li className='mb-2'><i className="fas fa-trophy me-2 text-warning"></i>Award Winning Academic Progress</li>
    <li className='mb-2'><i className="fas fa-lightbulb me-2 text-info"></i>Innovative Learning Solutions</li>
    <li className='mb-2'><i className="fas fa-globe me-2 text-success"></i>Global Community Engagement</li>
    <li className='mb-2'><i className="fas fa-user-graduate me-2 text-danger"></i>Personalized Learning Experience</li>
</ul>
            </div>
            {/* second split 6 cols */}
            <div className='col-md-6 text-center'>
                <img src="school.jpg"  className='img-fluid rounded shadow' />
            </div>
        </div> 
    </div>  
  </section>
    {/* Features section */} 
    {/* 3 cards col-md-4*3 */}
    <section id ="Features" className='py-5'>
        <div className='container'>
            <div className='row text-center'>
                <h2>Features</h2>
                {/* first split */}
                <div className='col-md-4 mb-4'>
                    <div className='card shadow p-4'>
                        <i className="fas fa-chalkboard-teacher fa-2x mb-3 text-primary mb-3"></i>
                        <h5>Teacher Management</h5>
                        <p className='text-muted'>Easily manage teacher profiles, schedules, and communication with our intuitive teacher management tools.</p>

                    </div>
                </div>
                 {/* second split */}
                <div className='col-md-4 mb-4'>
                    <div className='card shadow p-4'>
                        <i className="fas fa-user-graduate fa-2x mb-3 text-primary mb-3"></i>
                        <h5>Student Management</h5>
                        <p className='text-muted'>Efficiently manage student records, attendance, and performance with our comprehensive student management system.</p>

                    </div>
                </div>
                 {/* third split */}
                <div className='col-md-4 mb-4'>
                    <div className='card shadow p-4'>
                        <i className="fas fa-book fa-2x mb-3 text-primary mb-3"></i>
                        <h5>Course Management</h5>
                        <p className='text-muted'>Simplify course creation, scheduling,    and tracking with our user-friendly course management features.</p>
                        
                    </div>
                </div>
            </div>

        </div>
    </section>
    {/* login section */}
    <section id="Login" className='justify-content-center text-center py-5 align-items-center d-flex flex-column'>
        <div className='text-center p-5 shadow rounded bg-white'>
            <h1>Student Management</h1>
            <p>Please Login with credentials Provided by the Admin</p>
            <Link to="/login" className='btn btn-primary btn-lg ' style={{ background: "linear-gradient(135deg,var(--primary2-color)0%, var(--light-color)100%)", width:"100%" }}>Login</Link>
        </div>
    </section>
    {/* contact section */}
    {/* split into 3 col-md-4 */}
    <section id="Contact " className='text-light' style={{ background: "linear-gradient(135deg,var(--primary2-color)0%, var(--light-color)100%)"     }} >
        <div className='row mx-auto'>
            {/* first split */}
            <div className='col-md-4 text-center mb-4 container shadow p-3 rounded '>
                <i className="fas fa-map-marker-alt fa-2x mb-3 text-white mt-3 p-3"></i>
                <h6>Address</h6>
                <p>Nairobi, Kenya <br /> Westpoint Mpaka Road</p>
            </div>
            {/* second split */}
            <div className='col-md-4 text-center mb-4 container shadow p-3 rounded'>
                <i className="fas fa-phone-alt fa-2x mb-3 text-white mt-3 p-3"></i>
                <h6>Contact Us</h6>
                <p className='lead'>+254793945789 <br/>+254704181523</p>
            </div>
            {/* third split */}
            <div className='col-md-4 text-center mb-4 container shadow p-3 rounded'>
                <i className="fas fa-envelope fa-2x mb-3 text-white mt-3 p-3"></i>
                <h6>Email</h6>
                <p className='lead'>info@edumanage.com</p>
            </div>
        </div>
    </section>
    <footer className='text-center bg-dark text-light '>
        <div className='container '>
            {/* Let copyright pick the year using js year object */}
            <p className='mb-0'>
                &copy;{new Date().getFullYear()}
                 EduManage All rights reserved.
            </p>
        </div>

    </footer>
    </div> 
  )  
}

export default LandingPage
