import { Link } from "react-router-dom";

export default function Home({ user }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <span className="badge">Free for every young learner</span>
          <h1>
            Empowering the Next Generation of{" "}
            <span>Software Developers</span>
          </h1>
          <p>
            Learn to code by building real things. Five core courses, thousands
            of students and a community that has your back — from your first
            HTML tag to full-stack apps.
          </p>
          <div className="hero-actions">
            <Link to={user ? "/courses" : "/register"} className="btn-primary">
              {user ? "Go to Courses" : "Join Now →"}
            </Link>
            <Link to="/courses" className="btn-outline">
              Explore Courses
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="code-preview">
            <p className="code-label">Learn by Doing</p>
            <pre>{`const buildApp = async () => {\n  await learn();\n  return "Real Projects";\n};`}</pre>
          </div>
        </div>
      </section>

      {/* Why Tech for Youth */}
      <section className="why-section">
        <span className="pill">WHY CHOOSE US</span>
        <h2>Why Tech for Youth?</h2>
        <p className="subtitle">
          Built by developers who started exactly where you are — curious,
          ambitious and ready to build.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <div className="icon-box blue">💻</div>
            <h3>Project-based learning</h3>
            <p>
              Every track ships with real projects you build, break and fix — no
              passive theory marathons, just code you can show off.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-box purple">📖</div>
            <h3>Free video tracks</h3>
            <p>
              Curated, full-length video courses for every step of your journey
              — completely free, forever, on every device.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon-box green">💚</div>
            <h3>Local community support</h3>
            <p>
              Join study groups, hackathons and mentor sessions with young
              developers in your area who cheer you on.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section">
        <div className="rocket-box">🚀</div>
        <h2>Your coding journey starts today</h2>
        <p>
          Create a free account, pick your track and start building — your first
          project is one click away.
        </p>
        <div className="cta-actions">
          <Link to={user ? "/courses" : "/register"} className="btn-primary">
            {user ? "Start Learning →" : "Join Now →"}
          </Link>
          <Link to="/courses" className="btn-outline">
            Explore Courses
          </Link>
        </div>
      </section>
    </div>
  );
}