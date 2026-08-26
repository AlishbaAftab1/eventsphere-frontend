import {
  Mail,
  MapPin,
  Clock3,
  Send,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success(
      "Thank you! Your message has been received."
    );

    e.target.reset();
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <div className="container-custom">

          <div className="contact-hero-content">

            <span className="section-kicker">
              CONTACT EVENTSPHERE
            </span>

            <h1>
              Let's start a
              <br />
              <span>conversation.</span>
            </h1>

            <p>
              Have a question, suggestion or need help?
              Our team would love to hear from you.
            </p>

          </div>

        </div>

      </section>


      {/* CONTACT CONTENT */}
      <section className="section contact-main">

        <div className="container-custom">

          <div className="contact-layout">

            {/* LEFT */}
            <div className="contact-info-panel">

              <span className="section-kicker">
                GET IN TOUCH
              </span>

              <h2>
                We're here
                <br />
                <span>to help.</span>
              </h2>

              <p>
                Whether you're a participant, organizer or
                administrator, reach out to us whenever you
                need assistance.
              </p>


              <div className="contact-info-list">

                <div className="contact-info-item">

                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>
                      eventsphere@example.com
                    </strong>
                  </div>

                </div>


                <div className="contact-info-item">

                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <span>Location</span>
                    <strong>
                      College Campus
                    </strong>
                  </div>

                </div>


                <div className="contact-info-item">

                  <div className="contact-icon">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <span>Support Hours</span>
                    <strong>
                      Monday – Friday
                    </strong>
                  </div>

                </div>

              </div>


              <div className="contact-mini-card">

                <MessageCircle size={22} />

                <div>
                  <strong>
                    Need quick assistance?
                  </strong>

                  <span>
                    Send us a message and we'll get back to you.
                  </span>
                </div>

              </div>

            </div>


            {/* FORM */}
            <div className="contact-form-card">

              <div className="contact-form-heading">

                <span className="section-kicker">
                  SEND A MESSAGE
                </span>

                <h2>
                  Tell us what's
                  <span> on your mind.</span>
                </h2>

              </div>


              <form onSubmit={handleSubmit}>

                <div className="contact-form-row">

                  <div className="contact-form-group">

                    <label htmlFor="contact-name">
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />

                  </div>


                  <div className="contact-form-group">

                    <label htmlFor="contact-email">
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />

                  </div>

                </div>


                <div className="contact-form-group">

                  <label htmlFor="contact-message">
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows="6"
                    placeholder="Write your message here..."
                    required
                  ></textarea>

                </div>


                <button
                  type="submit"
                  className="home-btn home-btn-primary contact-submit"
                >
                  Send Message
                  <Send size={17} />
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* BOTTOM CTA */}
      <section className="contact-bottom">

        <div className="container-custom">

          <div className="contact-bottom-card">

            <div>
              <span className="section-kicker">
                READY TO EXPLORE?
              </span>

              <h2>
                Your next event
                <span> is waiting.</span>
              </h2>
            </div>

            <Link
              to="/events"
              className="home-text-link"
            >
              Browse Events
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;