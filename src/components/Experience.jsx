import React from 'react';
import { ArrowUpRight, ArrowRight, Eye } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience container section">
      <div className="experience-wrapper">
        <div className="experience-top">
          <div className="exp-left">
            <p className="exp-desc">
              Throughout your customer's entire buying journey, Rotar AI allow you to delight them at every step of the way, from their first visit to the final purchase.
            </p>
            <button className="btn btn-dark">
              Get Started <ArrowUpRight size={20} />
            </button>
          </div>
          <div className="exp-right">
            <h2 className="experience-title">
            <span className="exp-redefining">
              Redefining
            </span>{' '}
            Conversations<br />
            and{' '}
            <span className="exp-enhancing">
              Enhancing
            </span>{' '}
            User<br />
            <div className="inline-flex items-center">
              experience
              <div className="toggle-icon-eye">
                <Eye size={20} />
                <ArrowRight size={20} />
              </div>
            </div>
          </h2>
          </div>
        </div>

        <div className="experience-bottom">
          <div className="exp-features card-beige">
            <div className="exp-feature-item">
              <h3>Engage</h3>
              <p>Reach out to visitors proactively using personalized chatbot greetings. Turn website visits into sales opportunities.</p>
            </div>
            <div className="exp-feature-item">
              <h3>Nurture</h3>
              <p>Lead customers to a sale through recommended purchases and tailored offerings.</p>
            </div>
            <div className="exp-feature-item">
              <h3>Qualify</h3>
              <p>Generate and qualify prospects automatically. Transfer high-intent leads to your sales reps in real time to shorten the sales cycle.</p>
            </div>
          </div>

          <div className="exp-mockup">
            <img src="/devices.png" alt="Device Mockups" className="devices-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
