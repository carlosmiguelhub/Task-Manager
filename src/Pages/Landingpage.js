import React from 'react';
import './Landingpage.css';
import aboutImage from '../assets/Taskimage.png';
import './AboutPage.css';
import './ContactPage.css';
import Footer from '../components/Footer'; // Import the Footer component
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar"; // ✅ Import your new modern Navbar




const LandingPage = () => {
  return (
  <>
  <Navbar />
    <div className="main-container">
     <section className="landing-page" id="/">
      <div className="landing-container">
        <div className="text-section">
          <h1 className="headline">
            Manage Your Tasks <span className="highlight">Effortlessly</span>
          </h1>
          <p className="subtext">
            Organize, prioritize, and accomplish more with your smart task manager.  
            Stay focused and boost productivity with ease.
          </p>
         <Link to = "/login"> <button className="get-started-btn">Get Started <a href="#login"></a> </button>
         </Link>
        </div>
        <div className="image-section">
          <img src={aboutImage} alt="Task management" className="task-image" />
        </div>
      </div>
     
    </section>

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-image">
            <img src={aboutImage} alt="About Task Master" />
          </div>
          <div className="about-content">
            <h2 className="about-title">What is <span className="highlight">Task Master</span>?</h2>
            <p className="about-description">
              Task Master is your intelligent productivity companion — built to help you plan, organize,
              and achieve your goals with clarity and ease. Whether you’re managing a personal to-do list or
              leading a team project, Task Master gives you the tools to stay focused and productive.
            </p>
            <ul className="advantages-list">
              <li><span>✅</span> Intuitive task organization and categorization</li>
              <li><span>⚡</span> Smart reminders and deadline tracking</li>
              <li><span>📊</span> Real-time progress and analytics</li>
              <li><span>🤝</span> Seamless collaboration for teams</li>
            </ul>
            <button className="learn-more-btn">Learn More</button>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="map-card">
            <iframe
              title="Task Master Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d700.7136409696728!2d124.03000689566208!3d10.502977022459842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a9ba65563b8e17%3A0x583c2a5e6bc58db7!2sCebu%20Technological%20University%20-%20Danao%20Campus!5e1!3m2!1sen!2sph!4v1760022292724!5m2!1sen!2sph"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="contact-form">
            <h2>Get in <span className="highlight">Touch</span></h2>
            <p className="contact-desc">
              Have a question or want to collaborate? Fill out the form and I’ll get back to you as soon as possible.
            </p>
            <form>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="send-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
    </>
  );
};

export default LandingPage;
