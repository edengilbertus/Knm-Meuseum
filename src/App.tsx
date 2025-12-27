import './App.css'
import girlPearlEarring from './assets/girl-pearl-earring.png'
import dogPortrait from './assets/dog-portrait.png'

function App() {
  return (
    <div className="museum-landing">
      {/* Header */}
      <header className="header">
        <div className="header-left">+</div>
        <div className="logo">Knm</div>
        <nav className="header-right">
          <a href="#tickets">TICKETS</a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Left Typography Section */}
        <section className="typography-section">
          <div className="main-title">
            <span className="title-word title-the">THE</span>
            <span className="title-word title-art">ART</span>
          </div>
        </section>

        {/* Scattered Typography */}
        <div className="scattered-text">
          <span className="text-is-always">IS ALWAYS</span>
          <span className="text-a-story">A Story</span>
          <span className="text-tells">TELLS</span>
        </div>

        {/* Main Artwork */}
        <div className="artwork-container">
          <img 
            src={girlPearlEarring} 
            alt="Girl with a Pearl Earring" 
            className="main-artwork"
          />
        </div>

        {/* Right Content */}
        <aside className="right-content">
          {/* Eagle and Description */}
          <div className="eagle-section">
            <svg className="eagle-icon" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 5C35 5 45 10 48 18C50 24 48 32 42 38C38 42 32 45 30 45C28 45 22 42 18 38C12 32 10 24 12 18C15 10 25 5 30 5Z" stroke="currentColor" strokeWidth="1" fill="none"/>
              <path d="M30 12C32 12 36 14 38 18C39 21 38 26 35 30C33 33 31 35 30 35C29 35 27 33 25 30C22 26 21 21 22 18C24 14 28 12 30 12Z" stroke="currentColor" strokeWidth="0.5" fill="none"/>
              <path d="M22 42L18 48M38 42L42 48" stroke="currentColor" strokeWidth="1"/>
              <path d="M25 20L30 15L35 20M30 15V28" stroke="currentColor" strokeWidth="0.5"/>
            </svg>
            <p className="museum-description">
              Each work is an encounter with time — where beauty does not fade, but transforms. We invite you to experience art not as an object on display, but as a living dialogue between the artist and the viewer.
            </p>
          </div>

          {/* Hours Section */}
          <div className="hours-section">
            <p className="hours-label">OPEN DAILY</p>
            <p className="hours-time">
              10:00 AM<br />
              — 06:00 PM
            </p>
          </div>
        </aside>
      </main>

      {/* Ticket Card */}
      <div className="ticket-card">
        <div className="ticket-header">
          <span className="ticket-title">BUY TICKET</span>
          <div className="ticket-dots">
            {[...Array(12)].map((_, i) => (
              <span key={i}></span>
            ))}
          </div>
        </div>
        <div className="ticket-image">
          <img src={dogPortrait} alt="Featured Artwork" />
        </div>
      </div>
    </div>
  )
}

export default App
