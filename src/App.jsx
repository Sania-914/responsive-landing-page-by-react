import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      
      {/* Navbar Section */}
      <nav className="navbar">
        <div className="logo">MyBrand</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="cta-button">Get Started</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1>Build Amazing Projects</h1>
        <p>
          We help students and developers create stunning websites and applications. 
          Start your coding journey today with our simple guides.
        </p>
        <button className="cta-button">Learn More</button>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2>Our Features</h2>
        <div className="cards-container">
          
          {/* Card 1 */}
          <div className="card">
            <h3>Fast Performance</h3>
            <p>Our websites are optimized for speed and efficiency.</p>
          </div>

          {/* Card 2 */}
          <div className="card">
            <h3>Responsive Design</h3>
            <p>Looks perfect on all devices, from mobile to desktop.</p>
          </div>

          {/* Card 3 */}
          <div className="card">
            <h3>Easy to Use</h3>
            <p>Clean code structure that is easy to understand.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 MyBrand. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;