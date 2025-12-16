import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Exercise from "./app.exercise";
import "./App.css";


function Home() {

  return (
    <div className="home">
      <h1>WELCOME TO FITIVISION</h1>
      <br/>
      <div className="navbar">

        <nav>
          <ul id="navbar-list">
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#support">Support</a></li>
            <div className="home-links">
              <Link to="/login">Login</Link>
              <p> | </p>
              <Link to="/register">Register</Link>
            </div>
          </ul>
        </nav>
      </div>
      <section id="about">
        <br/>
        <h2>About Us</h2>
        <br></br>
        <p>FitVision is a smart, AI-powered fitness platform designed to help users perform exercises with the correct posture from the comfort of their homes. Our team aims to bridge the gap between traditional fitness guidance and modern technology by offering real-time posture correction without requiring a personal trainer. Using advanced pose detection models, React-based UI, and Firebase-backed data management, FitVision ensures accurate posture analysis, instant feedback, and a smooth workout experience.</p>
      </section>
      <section id="services">
        <br/>
        <h2>Services</h2>
        <br></br>
        <ul id="services-list">
          <li>Real-time posture detection and correction during exercises.</li>
          <li>Instant Corrective Feedback</li>
          <li>Accuracy and Performance Tracking</li>
          <li>User Progress Monitoring</li>
          <li>Web-Based Accessibility</li>
          <li>Exercise Analysis and Insights</li>
          <li>AI-Powered Pose Estimation</li>
          <li>User-Friendly Interface</li>
        </ul>
      </section>
     
      <section id="team">
        <br/>
        <h2>Our Team</h2>  
        <p>FitVision is developed by a dedicated two-member team, Daksh Kumar and Dhruv Gupta, who share a strong interest in technology, fitness, and real-world problem-solving. Together, we aimed to create a solution that helps people exercise safely and effectively from anywhere. With a passion for web development and AI-based applications, we combined our skills to design a smart, user-friendly posture detection system that can guide users in real time. Our collaborative effort, continuous learning, and commitment to innovation allowed us to build FitVision as a reliable and practical tool for modern fitness needs. We believe this project not only supports healthy living but also demonstrates the potential of AI in everyday life.</p>
        </section>
         <section id="support">
        <br/>
        <h2>Support</h2>
        <br></br>
        <p>Need guidance? FitVision experts are just a message away. </p>
        <p>Email:<Link to="mailto:dhruvgupta6871@gmail.com"> dhruvgupta6871@gmail.com</Link></p>
        <p>Phone:<Link to="tel:+91 9319366316"> +91 9319366316</Link></p>
      </section>

      

    </div>
  );
}


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={

              <PrivateRoute>
                <Dashboard >
                  <Exercise />
                </Dashboard>

              </PrivateRoute>
            }


          />
          <Route path="/squate_exercise" element={<Exercise />
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
