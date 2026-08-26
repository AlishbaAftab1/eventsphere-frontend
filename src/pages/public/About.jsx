import {
  Target,
  Eye,
  ShieldCheck,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">

        <div className="about-hero-overlay"></div>

        <div className="container-custom">

          <div className="about-hero-content">

            <span className="section-kicker">
              ABOUT EVENTSPHERE
            </span>

            <h1>
              Connecting students
              <br />
              with <span>experiences.</span>
            </h1>

            <p>
              A modern college event platform designed to make
              discovering, organizing and participating in campus
              events simpler and more meaningful.
            </p>

          </div>

        </div>

      </section>


      {/* STORY */}
      <section className="section about-story">

        <div className="container-custom">

          <div className="about-story-grid">

            <div className="about-story-image">

              <div className="about-image-overlay">
                <span>EVENTSPHERE</span>
                <strong>
                  Every event
                  <br />
                  becomes a memory.
                </strong>
              </div>

            </div>

            <div className="about-story-content">

              <span className="section-kicker">
                OUR STORY
              </span>

              <h2>
                Designed around
                <br />
                <span>student experiences.</span>
              </h2>

              <p>
                EventSphere was created to solve a simple problem:
                college events often involve scattered information,
                registration processes and attendance records.
              </p>

              <p>
                Our platform brings these experiences together in
                one organized digital environment where participants,
                organizers and administrators can work seamlessly.
              </p>

              <div className="about-highlight">
                <Sparkles size={20} />
                <span>
                  One platform. One experience. Every event.
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* MISSION VISION */}
      <section className="section about-values">

        <div className="container-custom">

          <div className="home-section-heading center-heading">

            <span className="section-kicker">
              WHAT DRIVES US
            </span>

            <h2>
              Built with a clear
              <br />
              <span>purpose.</span>
            </h2>

          </div>


          <div className="about-values-grid">

            <div className="about-value-card">

              <div className="about-value-icon">
                <Target size={27} />
              </div>

              <span>OUR MISSION</span>

              <h3>
                Make participation effortless.
              </h3>

              <p>
                Give students and organizers a professional,
                simple and reliable platform to manage every
                stage of a college event.
              </p>

            </div>


            <div className="about-value-card">

              <div className="about-value-icon">
                <Eye size={27} />
              </div>

              <span>OUR VISION</span>

              <h3>
                Make campus life more engaging.
              </h3>

              <p>
                Create a connected campus environment where
                students can discover opportunities, participate
                actively and build meaningful experiences.
              </p>

            </div>


            <div className="about-value-card">

              <div className="about-value-icon">
                <ShieldCheck size={27} />
              </div>

              <span>OUR PROMISE</span>

              <h3>
                Keep everything secure and organized.
              </h3>

              <p>
                Role-based access and structured workflows help
                keep participant, organizer and administrator
                activities protected.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ROLE SECTION */}
      <section className="section about-roles">

        <div className="container-custom">

          <div className="about-roles-card">

            <div>

              <span className="section-kicker">
                ONE PLATFORM
              </span>

              <h2>
                Everyone has a role.
                <br />
                <span>Everyone has a place.</span>
              </h2>

            </div>

            <div className="role-list">

              <div className="role-item">
                <Users size={19} />
                <div>
                  <strong>Participants</strong>
                  <span>Discover and join events</span>
                </div>
              </div>

              <div className="role-item">
                <Sparkles size={19} />
                <div>
                  <strong>Organizers</strong>
                  <span>Create and manage events</span>
                </div>
              </div>

              <div className="role-item">
                <ShieldCheck size={19} />
                <div>
                  <strong>Administrators</strong>
                  <span>Keep the platform organized</span>
                </div>
              </div>

            </div>

            <Link
              to="/events"
              className="home-text-link"
            >
              Explore the platform
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;