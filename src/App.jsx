import "./App.css";

function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>Tech Innovators Summit 2025</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#schedule">Schedule</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Event Details */}
      <section id="about" className="section">
        <h2>About the Event</h2>
        <p>
          The Tech Innovators Summit 2025 brings together leaders in AI,
          robotics, and cloud computing. Join us for inspiring talks,
          workshops, and networking opportunities.
        </p>
      </section>

      {/* Schedule */}
      <section id="schedule" className="section">
        <h2>Event Schedule</h2>
        <ul>
          <li><strong>10:00 AM</strong> – Opening Ceremony</li>
          <li><strong>12:30 PM</strong> – AI & Machine Learning Workshop</li>
          <li><strong>03:00 PM</strong> – Robotics Showcase</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Organized by: Aftab</p>
        <p>Contact: Aftab@example.com</p>
      </footer>
    </div>
  );
}

export default App;
