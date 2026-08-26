import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Award,
  Users,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";

function Home() {
  return (
    <main className="home-page">

      {/* ================= HERO ================= */}
      <section className="home-hero">

        <div className="home-hero-overlay"></div>

        <div className="container-custom home-hero-container">

          <div className="home-hero-content">

            <div className="hero-eyebrow">
              <Sparkles size={16} />
              College Event Information System
            </div>

            <h1>
              Where Campus
              <span> Experiences </span>
              Come Alive.
            </h1>

            <p>
              Discover exciting college events, register with ease,
              track your participation and collect your certificates —
              all from one beautiful platform.
            </p>

            <div className="home-hero-actions">

              <Link
                to="/events"
                className="home-btn home-btn-primary"
              >
                Explore Events
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="home-btn home-btn-secondary"
              >
                Join EventSphere
              </Link>

            </div>

            <div className="hero-trust">

              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                <span>Easy Registration</span>
              </div>

              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                <span>Digital Attendance</span>
              </div>

              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                <span>Digital Certificates</span>
              </div>

            </div>

          </div>

          {/* HERO FLOATING CARD */}
          <div className="home-hero-side">

            <div className="hero-event-card">

              <div className="hero-event-image">
                <div className="hero-event-badge">
                  <CalendarDays size={14} />
                  Campus Events
                </div>
              </div>

              <div className="hero-event-body">

                <span className="hero-mini-label">
                  ONE PLATFORM
                </span>

                <h3>
                  Your complete event journey
                </h3>

                <p>
                  From discovering an event to receiving
                  your certificate.
                </p>

                <div className="hero-mini-stats">

                  <div>
                    <strong>01</strong>
                    <span>Discover</span>
                  </div>

                  <div>
                    <strong>02</strong>
                    <span>Register</span>
                  </div>

                  <div>
                    <strong>03</strong>
                    <span>Participate</span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="hero-scroll">
          <span></span>
          Scroll to explore
        </div>

      </section>


      {/* ================= INTRO ================= */}
      <section className="home-intro section">

        <div className="container-custom">

          <div className="home-section-heading">

            <span className="section-kicker">
              WHY EVENTSPHERE
            </span>

            <h2>
              Everything you need.
              <br />
              <span>Nothing you don't.</span>
            </h2>

            <p>
              EventSphere brings students, organizers and
              administrators together through a simple,
              modern and organized event experience.
            </p>

          </div>


          <div className="home-feature-grid">

            <div className="home-feature-card featured">

              <div className="feature-icon">
                <CalendarDays size={25} />
              </div>

              <span className="feature-number">
                01
              </span>

              <h3>Discover Events</h3>

              <p>
                Explore technical, academic, cultural,
                sports and social events happening around
                your campus.
              </p>

              <Link to="/events">
                Explore events
                <ArrowRight size={16} />
              </Link>

            </div>


            <div className="home-feature-card">

              <div className="feature-icon">
                <ClipboardCheck size={25} />
              </div>

              <span className="feature-number">
                02
              </span>

              <h3>Easy Registration</h3>

              <p>
                Register for events quickly and keep
                all your registrations organized in one place.
              </p>

            </div>


            <div className="home-feature-card">

              <div className="feature-icon">
                <Users size={25} />
              </div>

              <span className="feature-number">
                03
              </span>

              <h3>Smart Attendance</h3>

              <p>
                Check in using your unique attendance
                code and keep your participation history.
              </p>

            </div>


            <div className="home-feature-card">

              <div className="feature-icon">
                <Award size={25} />
              </div>

              <span className="feature-number">
                04
              </span>

              <h3>Digital Certificates</h3>

              <p>
                Access your earned certificates digitally
                whenever you need them.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}
      <section className="home-experience section">

        <div className="container-custom">

          <div className="experience-card">

            <div className="experience-content">

              <span className="section-kicker">
                BUILT FOR CAMPUS LIFE
              </span>

              <h2>
                More than events.
                <br />
                <span>It's your experience.</span>
              </h2>

              <p>
                Whether you're attending a workshop, joining
                a competition, participating in a seminar or
                organizing your own event, EventSphere keeps
                everything connected.
              </p>

              <div className="experience-points">

                <div>
                  <ShieldCheck size={19} />
                  <span>Role-based secure access</span>
                </div>

                <div>
                  <Zap size={19} />
                  <span>Fast and organized event management</span>
                </div>

                <div>
                  <Award size={19} />
                  <span>Digital participation certificates</span>
                </div>

              </div>

              <Link
                to="/about"
                className="home-text-link"
              >
                Learn more about EventSphere
                <ArrowRight size={17} />
              </Link>

            </div>

            <div className="experience-visual">

              <div className="experience-image-card">

                <div className="experience-image-overlay">

                  <span>
                    EVENTSPHERE
                  </span>

                  <strong>
                    Connect.
                    <br />
                    Participate.
                    <br />
                    Grow.
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="home-cta section">

        <div className="container-custom">

          <div className="home-cta-card">

            <div className="cta-decoration cta-decoration-one"></div>
            <div className="cta-decoration cta-decoration-two"></div>

            <div className="cta-content">

              <span className="section-kicker">
                YOUR NEXT EXPERIENCE AWAITS
              </span>

              <h2>
                Ready to be part
                <br />
                of something great?
              </h2>

              <p>
                Explore upcoming events and start your
                EventSphere journey today.
              </p>

              <Link
                to="/events"
                className="home-btn home-btn-primary"
              >
                Explore Events
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;