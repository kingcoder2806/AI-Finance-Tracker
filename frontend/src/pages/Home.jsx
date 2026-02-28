export default function Home({ onEnter }) {
  return (
    <div className="home-hero">
      <div className="home-card">
        <div className="home-wordmark">FINANCE AI</div>
        <h1 className="home-title">Your money, clearly.</h1>
        <p className="home-sub">
          Track expenses, visualise spending patterns, and get instant
          answers from an AI assistant — all in one place.
        </p>
        <div className="home-features">
          <span>Smart Dashboard</span>
          <span>AI Assistant</span>
          <span>Live Charts</span>
        </div>
        <button className="home-cta" onClick={onEnter}>
          Get Started
        </button>
      </div>
    </div>
  )
}
