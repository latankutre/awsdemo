import "./App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">CloudX</h2>
        <ul className="nav-links">
          <li>Products</li>
          <li>Solutions</li>
          <li>Pricing</li>
          <li>Docs</li>
          <li className="btn">Sign In</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Build & Scale with Cloud Power ☁️</h1>
          <p>
            Launch apps globally with secure, scalable, and high-performance
            cloud services.
          </p>
          <div className="hero-buttons">
            <button className="primary">Get Started</button>
            <button className="secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Core Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>Compute</h3>
            <p>Run virtual servers with high scalability</p>
          </div>
          <div className="service-card">
            <h3>Storage</h3>
            <p>Secure and reliable cloud storage solutions</p>
          </div>
          <div className="service-card">
            <h3>Database</h3>
            <p>Managed databases with auto scaling</p>
          </div>
          <div className="service-card">
            <h3>Networking</h3>
            <p>Fast and secure global networking</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start building today</h2>
        <p>No credit card required. Free tier available.</p>
        <button>Launch Now</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 CloudX. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;