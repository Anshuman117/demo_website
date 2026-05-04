import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container section">
      <div className="hero-wrapper card animate-slide-up">
        <div className="hero-content">
          <div className="hero-left">
            <h2 className="hero-title">
            Website Development <br />
            &amp; Designing{' '}
            <span className="hero-for">
              for
            </span>
            <br />
            <div className="inline-flex items-center">
              <span className="hero-growth">
                Business Growth
              </span>
              <div className="toggle-icon">
                <div className="toggle-circle"></div>
              </div>
            </div>
          </h2>

            <p className="hero-description">
              Embrace AI chatbot technology in a GPT-4-supported communication
              tool to help your customers, empower your team, and reduce your
              workload.
            </p>

            <div className="card-beige guide-card">
              <h3>Guide: The Rotar AI<br/>Tutorial Hand Book</h3>
              <p>Everything you need to know<br/>about the first steps in chatbots.</p>
            </div>
          </div>

          <div className="hero-right">
            <div className="form-card">
              <h3 className="form-title">You can start with just one click.</h3>
              
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Name" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Email" />
                </div>
                <div className="form-group">
                  <label>Phone No</label>
                  <input type="text" placeholder="Phone No" />
                </div>
              </div>

              <div className="form-group">
                <label>Service</label>
                <div className="select-wrapper">
                  <select>
                    <option value="">Service</option>
                  </select>
                  <ChevronDown className="select-icon" size={20} />
                </div>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary">
                  Submit
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </div>

            <div className="stats-row">
              <div className="stat-card card-light-green bubbly-bg">
                <div className="stat-content-wrapper">
                  <div className="stat-number">+ 500</div>
                  <p>Big companies use Rotar AI for their services</p>
                </div>
              </div>
              <div className="stat-card card-dark ai-card">
                <div className="ai-bg-circles">
                  <div className="ai-circle c1"></div>
                  <div className="ai-circle c2"></div>
                  <div className="ai-circle c3"></div>
                  <div className="ai-circle c4"></div>
                  <div className="ai-circle c5"></div>
                </div>
                <div className="ai-content">
                  <div className="ai-stars">
                    <svg viewBox="0 0 24 24" fill="white" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><path d="M12 0l2.3 8.7L23 11l-8.7 2.3L12 22l-2.3-8.7L1 11l8.7-2.3z"/></svg>
                    <svg viewBox="0 0 24 24" fill="white" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><path d="M12 0l2.3 8.7L23 11l-8.7 2.3L12 22l-2.3-8.7L1 11l8.7-2.3z"/></svg>
                    <svg viewBox="0 0 24 24" fill="white" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><path d="M12 0l2.3 8.7L23 11l-8.7 2.3L12 22l-2.3-8.7L1 11l8.7-2.3z"/></svg>
                  </div>
                  <h3>AI-driven<br/>customer service</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
